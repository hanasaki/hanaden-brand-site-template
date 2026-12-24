/* Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only */
/* (c) 2026-* Frederick Bloom — Hanaden — nav.js */
/* DRY component system: footer injection, sidebar, mermaid, particles */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    // --- Scroll-in animation observer ---
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      document.querySelectorAll('.observe-in').forEach(function (el) {
        observer.observe(el);
      });
    }
    // --- Mermaid initialization ---
    if (typeof mermaid !== 'undefined') {
      mermaid.initialize({
        startOnLoad: false, securityLevel: "strict",
        theme: 'dark',
        themeVariables: {
          darkMode: true,
          background: '#0a0f1d',
          primaryColor: '#1a2744',
          primaryBorderColor: '#3bf5a9',
          primaryTextColor: '#e2e8f0',
          secondaryColor: '#7c3aed',
          tertiaryColor: '#111827',
          lineColor: '#3bf5a9',
          textColor: '#e2e8f0',
          mainBkg: '#111827',
          nodeBorder: '#3bf5a9',
          clusterBkg: 'rgba(17,24,39,0.6)',
          clusterBorder: '#1e293b',
          titleColor: '#ffffff',
          edgeLabelBackground: '#0a0f1d',
          nodeTextColor: '#e2e8f0'
        },
        flowchart: { curve: 'basis', padding: 10 },
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 13
      });
    }

    document.querySelectorAll('.mermaid').forEach(async block=>{
      const source=block.textContent;
      try { await mermaid.run({nodes:[block]}); }
      catch { block.textContent=source; }
    });
    // --- Particle canvas (hub page only) ---
    var canvas = document.getElementById('particles');
    if (canvas && !matchMedia('(prefers-reduced-motion: reduce)').matches && canvas.getContext) {
      initParticles(canvas);
    }
  });

  // ==========================================================================
  // Particles
  // ==========================================================================
  function initParticles(canvas) {
    var ctx = canvas.getContext('2d');
    var particles = [];
    var PARTICLE_COUNT = 60;
    var MAX_DIST = 120;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (var i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            var alpha = (1 - dist / MAX_DIST) * 0.15;
            ctx.strokeStyle = 'rgba(59, 245, 169, ' + alpha + ')';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      for (var k = 0; k < particles.length; k++) {
        var p = particles[k];
        ctx.fillStyle = 'rgba(59, 245, 169, 0.6)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
})();

const menu=document.querySelector('.page-sidebar details');
if(menu){
  const narrow=matchMedia('(max-width:900px)');
  const positionMenu=()=>{menu.open=!narrow.matches};
  positionMenu();
  narrow.addEventListener('change',positionMenu);
}
