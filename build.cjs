/* Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only */
// Build trusted Markdown sources. Nothing is fetched during generation.
const fs=require('node:fs'), path=require('node:path').posix, marked=require('./tools/marked.min.js');
const read=file=>fs.readFileSync(file,'utf8');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function settings(){
  const out=Object.create(null);
  for(const line of read('site.toml').split(/\r?\n/)){
    if(!line.trim()||line.trim().startsWith('#')) continue;
    const m=line.match(/^([a-z_]+)\s*=\s*(.*)$/);
    if(!m||Object.hasOwn(out,m[1])) throw Error(line);
    out[m[1]]=JSON.parse(m[2]);
  }
  for(const [size,...keys] of [[out.module_ids.length,'module_names'],[2,'topics','audiences'],[4,'routes','headings','descriptions','tags'],[out.projects.length,'destinations','summaries'],[out.documents.length,'downloads']]){
    for(const key of keys) if(out[key].length!==size)throw Error('Check '+key);
  }
  if(new Set(out.routes).size!==4||out.routes.some(s=>!/^([a-z0-9-]+\/)*[a-z0-9-]+$/.test(s)))throw Error('Invalid routes');
  return out;
}
const c=settings();
const output = 'docs/site/';
const pagesToWrite = new Map();

function moduleFlow(id){
  const nodes = c.module_ids.map((key, i) =>
    link(key + '.html', escape(c.module_names[i]), key === id ? 'aria-current="page"' : '')
  );
  return '<nav class="flow" aria-label="' + escape(c.module_label) + '">' +
    nodes.join('<span aria-hidden="true">→</span>') + '</nav>';
}
function render(name,data){
  return read('theme/'+name+'.html').replace(/{{(\w+)}}/g,(_,key)=>{
    if(data[key]===undefined)throw Error('Missing '+key);
    return data[key];
  });
}
function pageList(folder){
  const files=fs.readdirSync('content/'+folder,{recursive:true}).filter(f=>f.endsWith('.md'));
  if(!files.includes('index.md'))throw Error('Missing index.md in '+folder);
  return files.sort((a,b)=>a==='index.md'?-1:b==='index.md'?1:a.localeCompare(b,'en',{numeric:true})).map(file=>{
    if(!/^[a-z0-9/-]+\.md$/.test(file))throw Error(file);
    const md=read('content/'+folder+'/'+file).replace(/^\+\+\+[\s\S]*?\+\+\+\s*/,'');
    const title=md.match(/^# (.+)$/m)?.[1];
    if(!title)throw Error('Missing H1 '+file);
    return {title:escape(title),file:folder+'/'+file.replace(/\.md$/,'.html'),group:path.dirname(file),md};
  });
}
function article(md){
  // The common page footer already carries the source document notice.
  md = md.replace(/\n---\n\nCopyright © 2026 Frederick Bloom [^\n]*\s*$/, '');
  const ids=new Set();
  return marked.parse(md).replace(/<h2>(.*?)<\/h2>/g,(_,heading)=>{
    let id=slug(heading);while(ids.has(id))id+='-2';ids.add(id);
    return '<h2 id="'+id+'">'+heading+'</h2>';
  }).replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,'<pre class="mermaid">$1</pre>')
  .replace(/<table>[\s\S]*?<\/table>/g,table=>{
    const labels=[...table.matchAll(/<th[^>]*>(.*?)<\/th>/g)].map(m=>escape(m[1]));
    let i=0;return table.replace(/<td(.*?)>([\s\S]*?)<\/td>/g,(_,attrs,body)=>'<td data-label="'+labels[i++%labels.length]+'"'+attrs+'><span>'+body+'</span></td>');
  });
}
const route=i=>c.routes[i]+'/index.html';
function link(url,label,attrs=''){
  if(!/^(https?:\/\/|[a-z0-9._/-]+$)/i.test(url))throw Error('Invalid link '+url);
  return '<a href="'+escape(url)+'" '+attrs+'>'+label+'</a>';
}
const section=i=>escape(c.audiences[i>>1]+' · '+c.topics[i%2]);
function emit(file,i,main){
  const local = i < 0 ? '' : file.slice(c.routes[i].length + 1);
  const modulePath = local.startsWith('modules/') ? local : null;
  const base='../'.repeat(file.split('/').length-1),current=Math.max(i,0);
  const buttons=(labels,group)=>labels.map((label,j)=>{
    const target=group?j*2+current%2:current-current%2+j;
    return link(base+(modulePath ? c.routes[target]+'/'+modulePath : route(target)),escape(label),'class="nav__mode-btn'+(i===target?' active" aria-current="true"':'"'));
  }).join('');
  const html=render('page',{base,title:main.title+' · '+escape(c.brand),brand:escape(c.brand),initial:escape(c.initial),
    navigation:escape(c.navigation),topics:buttons(c.topics,false),audiences:buttons(c.audiences,true),
    downloads:c.documents.map((f,j)=>link(base+'files/'+f,escape(c.downloads[j]),'download')).join(' · '),
    copyright:escape(c.copyright),version:escape(c.version),main:main.html,
    diagram:main.html.includes('class="mermaid"')?'<script defer src="'+base+'assets/mermaid.min.js"></script>':''});
  pagesToWrite.set(file,html);
}
function hub(){
  const cards=c.routes.map((_,i)=>link(route(i),'<div class="matrix__label matrix__label--'+(i<2?'biz':'tech')+'">'+section(i)+'</div><h3>'+escape(c.headings[i])+'</h3><p>'+escape(c.descriptions[i])+'</p><span class="matrix__tag">'+escape(c.tags[i])+'</span>','class="matrix__cell"')).join('');
  const projects=c.projects.map((name,j)=>'<div>'+link(c.destinations[j],escape(name))+'<span>'+escape(c.summaries[j])+'</span></div>').join('');
  return render('home',{cards,projects,title:escape(c.title),logo:escape(c.logo),banner:escape(c.banner),tagline:escape(c.tagline),summary:escape(c.summary),directory:escape(c.directory),particles:c.particles?'<canvas id="particles"></canvas>':''});
}
function buildSection(folder,i){
  const pages=pageList(folder);
  pages.forEach((page,j)=>{
    const rel=p=>path.relative(path.dirname(page.file),p.file);
    let group='.';
    const links=pages.map(p=>{
      const heading=p.group!==group&&p.group!=='.'?'<li class="group">'+escape(p.group==='modules'?c.module_label:p.group.replaceAll('/',' › '))+'</li>':'';
      group=p.group;
      return heading+'<li>'+link(rel(p),p.title,p===page?'class="active" aria-current="page"':'')+'</li>';
    }).join('');
    const step=(j?link(rel(pages[j-1]),'← '+pages[j-1].title):'<span></span>')+(pages[j+1]?link(rel(pages[j+1]),pages[j+1].title+' →'):'');
    emit(page.file,i,{title:page.title,html:render('document',{section:section(i),body:article(page.md).replace('<p>{{flow}}</p>',()=>moduleFlow(path.basename(page.file,'.html'))),links,step,pages:escape(c.pages)})});
  });
}
// Render first. A malformed source cannot erase a previously working output.
emit('index.html',-1,{title:escape(c.title),html:hub()});
c.routes.forEach(buildSection);
for (const folder of c.routes) {
  for (const key of c.module_ids) {
    const destination = folder + '/modules/' + key + '.html';
    if (!pagesToWrite.has(destination)) throw Error('Missing module '+destination);
  }
}
for (const [file, html] of pagesToWrite) {
  fs.mkdirSync(output + path.dirname(file), {recursive:true});
  fs.writeFileSync(output + file, html);
}
for (const file of fs.readdirSync(output, {recursive:true})) {
  if (!file.endsWith('.html') || pagesToWrite.has(file) || /^(files|assets)\//.test(file)) continue;
  if (read(output+file).startsWith('<!doctype html>\n<!-- generated by build.cjs -->')) {
    fs.unlinkSync(output+file);
  }
}
