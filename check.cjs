/* Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
const pages=fs.readdirSync('docs/site',{recursive:true}).filter(p=>p.endsWith('.html'));
let links=0, modes=0;
const routes=JSON.parse(read('site.toml').match(/^routes\s*=\s*(.+)$/m)[1]);
assert(pages.includes('index.html'));
for(const page of pages){
 if(page.startsWith('files/'))continue;
 const html=read('docs/site/'+page);
 assert(html.includes('<h1'),page);
 assert(!html.includes('href="#/'),page);
 const i=routes.findIndex(r=>page.startsWith(r+'/'));
 const buttons=[...html.matchAll(/href="([^"]+)" class="nav__mode-btn( active)?"/g)];
 assert.equal(buttons.length,4);
 if(i>=0){
   const expected=[i-i%2,i-i%2+1,i%2,i%2+2];
   buttons.forEach((b,j)=>{
     assert.equal(path.join(path.dirname(page),b[1]),routes[expected[j]]+(page.includes('/modules/')?'/modules/'+path.basename(page):'/index.html'));
     assert.equal(Boolean(b[2]),i===expected[j]);modes++;
   });
 }
 for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(/^https?:/.test(m[1]))continue;
   const [file,hash]=m[1].split('#');
   const dest='docs/site/'+(file?path.join(path.dirname(page),file):page);
   assert(fs.existsSync(dest),page+' => '+dest);
   if(hash)assert(read(dest).includes('id="'+hash+'"'),page+' => '+hash);
   if(dest.endsWith('.pdf'))assert(read(dest).startsWith('%PDF-'));
   links++;
 }
}
console.log(pages.length+' pages, '+links+' local references, '+modes+' selector checks');
