/* RUIDO — interacción compartida (web principal y landing) */
(() => {
  // ⚠️ Reemplazar por el número real de WhatsApp de Ruido (código de país + número, sin + ni espacios).
  const WHATSAPP = '51000000000';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  // ---------- enlaces de WhatsApp con mensaje listo ----------
  $$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || 'Hola Ruido, quiero hacer ruido con mi marca.'); a.target = '_blank'; a.rel = 'noopener'; });


  // ---------- logotipo «ruido» en titulares, tele y gritos ----------
  const LOGO = '<svg viewBox="0 0 901.77 383.81" fill="currentColor" aria-hidden="true"><path d="M346.65,320.02c-17.75-10.36,12.58-169.47,11.85-182.79-.74-13.32-47.37,2.96-47.37,2.96,0,0-12.57,119.15-22.19,136.17-9.62,17.03-19.24,28.86-39.22,10.37-19.98-18.51,5.07-81.46-4.55-118.47-9.62-37-33.3-35.82-45.88-36.56-12.58-.74-24.42,14.41,3.7,26.64,12.07,5.25-25.8,106.18-24.32,148.37,1.47,42.18,38.49,64.38,71.05,71.78,32.56,7.4,54.75-47.36,59.94-33.31,5.19,14.06,9.62,25.17,32.56,27.38,22.94,2.22,36.26-24.42,41.45-41.44,5.17-17.03-19.24-.74-37.01-11.1h0Z"/><path d="M389.46,100.09c7.94,21.05,7.45,255.14,7.25,272.55-.2,14.38,20.86,8.64,34.78,10.37,13.92,1.73,29.11-20.94,36.72-38.32,7.61-17.38-5.1-246.56-2.41-254.65,2.7-8.09-82.94-7.49-76.34,10.05h0Z"/><path d="M400.7,60.84c6.81,3.16,51.04-19.31,51.05-25.35.03-6.04-33.68-29.46-33.68-29.46.59-.12-23.91,19.14-22.48,29.42,1.45,10.27-1.7,22.23,5.1,25.39h.01Z"/><path d="M660.35,2.12c2.21-4.44-60.04-.53-60.04-.53.56.74-8.82,166.45-7.16,180.51,0-2.09-10.49-10.41-27.44-21.35-15.24-9.85-74.43-23.52-77.75,111.9-2.76,105.83,35.37,111.01,58.57,107.31,23.21-3.71,54.14-31.83,54.14-31.83,0,0,24.87,38.49,44.76,35.52,19.89-2.96,34.26-29.6,35.36-37.74,1.11-8.14-29.83-62.16-29.83-62.16,0,0,7.18-277.2,9.39-281.64h0Z"/><path d="M57.98,99.03c-9.73,2.21-17.08,5.12-17.67,5.12-1.37,0-23.23-19.13-23.23-19.13,0,0-28,25.27-12.3,36.21,15.71,10.93,34.15,2.05,34.15,80.61s2.05,170.09,2.05,173.51,36.89,6.83,36.89,6.83c0,0,24.59-19.81,29.38-35.52s21.18-46.45,18.44-71.72c-1.37-12.67-3.77-32.88-5.13-50.32-.73-26.67,3.02-76.96,45.45-46.14,12.51-1.92,12.86-52.03,12.86-52.03l-22.53-20.35s-39.97-22.39-98.36-7.05v-.02Z"/><path d="M771.52,122.08c-44.63,3.72-75.14,1.49-81.08,134.66-5.95,133.17,87.04,112.34,101.93,112.34s107.12-30.51,109.36-122.01c2.24-91.51-85.56-128.71-130.2-124.99h0ZM799.79,253.02c-14.89,3.73-50.6-34.22-40.17-61.01,10.41-26.78,34.96-10.41,50.58,4.47,15.63,14.88,4.46,52.82-10.41,56.54h0Z"/></svg>';
  $$('.logo-ruido').forEach(el => el.innerHTML = LOGO);

  // ---------- isotipo vivo: las puntas respiran y el ojo mira ----------
  const ISO = { estrella: 'M934.3,816.09c-103.28-47.68-111.07-191.54-13.47-250.05l101.33-60.8-49.56-85.58-101.25,44.44c-101.79,44.68-212.93-39.94-197.06-149.9l38.07-298.01L624.23,0l-79.8,287.99c-26.96,108.32-162.89,144.37-239.95,63.55L122.83,161.06l-70.36,57.96,172.03,217.48c69.54,87.91,14.14,217.98-97.41,228.79L0,677.61l2.95,95.7,125.74,2.34c111.99,2.11,177.33,127.22,115.1,220.31l-118.13,185.56,81.26,65.33,135.56-166.89c70.27-86.18,207.85-61.59,243.81,43.7l33.74,98.72,103.58-25.73-23.46-102.78c-25.28-110.62,83.19-204.48,188.98-163.69l194.22,74.35,36.9-99.54-185.94-88.93Z', izq: 'M517.31,835.41c-27.22,2.29-54.97,1.01-82.47-4.04-13.29-2.44-26.58-5.78-39.71-10.04-47.16-15.28-64.13-73.4-32.55-111.62,32.72-39.63,73.75-69.59,119.06-88.69,8.52-3.59,9.52,5.5,1.81,21.88-7.7,16.38-15.15,39.51-22.62,71.95-20.49,88.87,15.77,107.85,45.18,111.45,15.83,1.94,17.05,8.6,11.3,9.11Z', pupila: 'M560.39,729.65c-14.07.89-40.1-39.38-26.2-61.9,13.89-22.51,33.36-3.63,45.05,12.42,11.62,16.1-4.77,48.58-18.84,49.48Z', der: 'M731.55,723.17c-29.87,36.11-64.84,68.72-107.31,83.41-18.3,6.33-11.28-.15-2.7-6.53,16.09-11.96,26.71-33.18,32.07-58.89,16.44-78.46-49.31-125.51-90.95-133.85-10.39-2.08-4.72-7.94,8.71-9.31,2.84-.29,5.68-.54,8.53-.75,26.24-1.95,52.87-.6,79.28,4.25,13.35,2.45,26.64,5.79,39.82,10.06,35.21,11.34,53.57,46.62,47.49,79.71-2.06,11.23-6.94,22.22-14.94,31.91Z' };
  const COLORES = { rojo:'#f13912', crema:'#fff8e1', tinta:'#191919' };
  const NS = 'http://www.w3.org/2000/svg';
  const muestreo = (() => {
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', 0); svg.setAttribute('height', 0); svg.style.position = 'absolute';
    document.body.appendChild(svg);
    const p = document.createElementNS(NS, 'path'); svg.appendChild(p);
    p.setAttribute('d', ISO.estrella);
    const L = p.getTotalLength(), N = 720, pts = [];
    for (let i = 0; i < N; i++) { const q = p.getPointAtLength(L * i / N); pts.push([q.x, q.y]); }
    const caja = d => { p.setAttribute('d', d); return p.getBBox(); };
    const bi = caja(ISO.izq), bd = caja(ISO.der), bp = caja(ISO.pupila);
    svg.remove();
    return { pts, bi, bd, bp };
  })();
  const { pts, bi, bd, bp } = muestreo;
  const ox = Math.min(bi.x, bd.x), oy = Math.min(bi.y, bd.y);
  const ow = Math.max(bi.x + bi.width, bd.x + bd.width) - ox, oh = Math.max(bi.y + bi.height, bd.y + bd.height) - oy;
  const cx = ox + ow / 2, cy = oy + oh / 2;
  const polar = pts.map(([x, y]) => [Math.hypot(x - cx, y - cy), Math.atan2(y - cy, x - cx)]);
  const rMax = Math.max(...polar.map(p => p[0])), rIn = rMax * .42;
  const ojoD = (s) => { const h = oh * s; return `M${ox},${cy} Q${cx},${cy - h} ${ox + ow},${cy} Q${cx},${cy + h} ${ox},${cy}Z`; };
  let mx = null, my = null;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  const vivos = [];
  $$('img[src$="isotipo.svg"]').forEach((img, k) => {
    const tono = img.dataset.tono || (img.closest('.cierre') ? 'crema' : 'rojo');
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '-140 -140 1400 1527'); s.setAttribute('class', img.className + ' iso-vivo'); s.setAttribute('aria-hidden', 'true');
    if (img.getAttribute('style')) s.setAttribute('style', img.getAttribute('style').replace(/filter:[^;]+;?/, ''));
    const id = 'ojo' + k;
    const c = COLORES[tono];
    s.innerHTML = `<defs>
      <clipPath id="${id}c"><path class="almendra"/></clipPath>
      <mask id="${id}m" maskUnits="userSpaceOnUse" x="-140" y="-140" width="1400" height="1527"><rect x="-140" y="-140" width="1400" height="1527" fill="#fff"/><path class="almendra" fill="#000"/></mask>
      <mask id="${id}p" maskUnits="userSpaceOnUse" x="-140" y="-140" width="1400" height="1527"><rect x="-140" y="-140" width="1400" height="1527" fill="#fff"/><path d="${ISO.pupila}" fill="#000"/></mask>
    </defs>
      <path class="estrella" fill="${c}" mask="url(#${id}m)"/>
      <g clip-path="url(#${id}c)"><g class="iris"><ellipse cx="${cx}" cy="${cy}" rx="${ow * .2}" ry="${oh * .62}" fill="${c}" mask="url(#${id}p)"/></g></g>`;
    img.replaceWith(s);
    const o = { s, est: s.querySelector('.estrella'), alm: [...s.querySelectorAll('.almendra')], iris: s.querySelector('.iris'), fase: k * 1.7, visible: true, mira: 0 };
    new IntersectionObserver(([e]) => o.visible = e.isIntersecting).observe(s);
    vivos.push(o);
  });
  const anima = t => {
    const tt = t / 1000;
    for (const o of vivos) {
      if (!o.visible) continue;
      // puntas que se estiran una por una
      let d = '';
      for (let i = 0; i < polar.length; i++) {
        const [r, a] = polar[i];
        const extra = r > rIn ? (r - rIn) * (.16 * Math.sin(tt * 1.6 + a * 3 + o.fase) + .06 * Math.sin(tt * 2.7 - a * 5)) : 0;
        const rr = r + extra;
        d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1);
      }
      o.est.setAttribute('d', d + 'Z');
      // el ojo mira de un lado a otro (o hacia el cursor si está cerca)
      let objetivo = Math.sin(tt * .9 + o.fase) > .35 ? 1 : Math.sin(tt * .9 + o.fase) < -.35 ? -1 : 0;
      if (mx !== null) { const b = o.s.getBoundingClientRect(); const dx = mx - (b.left + b.width / 2); if (Math.abs(dx) < innerWidth * .6 && Math.abs(my - (b.top + b.height / 2)) < innerHeight * .7) objetivo = Math.max(-1, Math.min(1, dx / (innerWidth * .3))); }
      o.mira += (objetivo - o.mira) * .08;
      o.iris.setAttribute('transform', `translate(${(o.mira * ow * .26).toFixed(1)},0)`);
      // parpadeo cada pocos segundos
      const ciclo = (tt + o.fase) % 4.2, abre = ciclo < .16 ? Math.abs(ciclo - .08) / .08 : 1;
      o.alm.forEach(p => p.setAttribute('d', ojoD(Math.max(.06, abre))));
    }
    if (!reduce) requestAnimationFrame(anima);
  };
  requestAnimationFrame(anima);

  // ---------- la banda: tocar para encender (celular) ----------
  $$('.miembro').forEach(m => m.addEventListener('click', () => m.classList.toggle('encendido')));

  // ---------- héroe: linterna + paralaje ----------
  $$('.hero').forEach(hero => {
    const lint = $('.linterna', hero);
    const movibles = $$('.escena > *, .megafono', hero);
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (lint) { lint.style.setProperty('--mx', x * 100 + '%'); lint.style.setProperty('--my', y * 100 + '%'); }
      if (!reduce) movibles.forEach(m => { m.style.setProperty('--px', (x - .5) * -26 + 'px'); m.style.setProperty('--py', (y - .5) * -18 + 'px'); });
    });
  });

  // ---------- niebla ----------
  $$('canvas.niebla').forEach(c => {
    const host = c.parentElement, g = c.getContext('2d');
    const n = +c.dataset.n || 8, alpha = +c.dataset.a || .06, speed = +c.dataset.v || .0003;
    const dpr = Math.min(devicePixelRatio, 1.5);
    let w, h, mx = -1e4, my = -1e4, visible = true;
    const size = () => { w = c.width = host.clientWidth * dpr; h = c.height = host.clientHeight * dpr; };
    size(); addEventListener('resize', size);
    host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); mx = (e.clientX - r.left) * dpr; my = (e.clientY - r.top) * dpr; });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !reduce) requestAnimationFrame(draw); }).observe(host);
    const puffs = Array.from({ length: n }, () => ({ x: Math.random(), y: .35 + Math.random() * .7, r: .18 + Math.random() * .3, vx: (Math.random() - .5) * speed, vy: -Math.random() * speed * .5, o: Math.random() * 7 }));
    let t = 0;
    function draw() {
      g.clearRect(0, 0, w, h);
      for (const p of puffs) {
        p.x += p.vx; p.y += p.vy + Math.sin(t / 90 + p.o) * .0004;
        if (p.x < -.4) p.x = 1.4; if (p.x > 1.4) p.x = -.4; if (p.y < -.3) p.y = 1.2;
        let px = p.x * w, py = p.y * h; const R = p.r * Math.max(w, h);
        const dx = px - mx, dy = py - my, d = Math.hypot(dx, dy) || 1;
        if (d < R) { const k = (1 - d / R) * 40; px += dx / d * k; py += dy / d * k; }
        const grd = g.createRadialGradient(px, py, 0, px, py, R);
        grd.addColorStop(0, `rgba(226,220,206,${alpha})`); grd.addColorStop(.55, `rgba(200,192,176,${alpha * .45})`); grd.addColorStop(1, 'rgba(200,192,176,0)');
        g.fillStyle = grd; g.beginPath(); g.arc(px, py, R, 0, 7); g.fill();
      }
      t++; if (visible && !reduce) requestAnimationFrame(draw);
    }
    draw();
  });

  // ---------- aparición al hacer scroll ----------
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.revela').forEach(el => io.observe(el));

  // ---------- manifiesto: palabras que se encienden ----------
  $$('.frase').forEach(f => {
    const rojas = (f.dataset.rojo || '').split(' ');
    const palabras = f.textContent.trim().split(/\s+/);
    f.innerHTML = palabras.map(p => `<span class="p${rojas.includes(p) ? ' r' : ''}">${p}</span>`).join(' ');
    const spans = $$('.p', f);
    const pinta = () => {
      const r = f.getBoundingClientRect(), vh = innerHeight;
      const prog = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
      const k = Math.round(prog * spans.length);
      spans.forEach((s, i) => s.classList.toggle('on', i < k || reduce));
    };
    addEventListener('scroll', pinta, { passive: true }); pinta();
  });

  // ---------- paralaje vertical suave ----------
  const sy = $$('[data-sy]');
  if (sy.length && !reduce) {
    const mueve = () => sy.forEach(el => { const r = el.parentElement.getBoundingClientRect(); el.style.setProperty('--sy', (r.top + r.height / 2 - innerHeight / 2) * -(+el.dataset.sy) + 'px'); });
    addEventListener('scroll', mueve, { passive: true }); mueve();
  }

  // ---------- servicios: objeto 3D sigue al cursor ----------
  const obj = $('.objeto');
  if (obj) {
    const img = $('img', obj);
    $$('.fila[data-objeto]').forEach(f => {
      f.addEventListener('pointerenter', () => { img.src = f.dataset.objeto; obj.classList.add('on'); });
      f.addEventListener('pointerleave', () => obj.classList.remove('on'));
    });
    addEventListener('pointermove', e => { obj.style.setProperty('--ox', e.clientX + 110 + 'px'); obj.style.setProperty('--oy', e.clientY + 'px'); });
  }

  // ---------- marcas: órbita de stickers arrastrables ----------
  const orb = $('.orbita');
  if (orb) {
    const marcas = [
      ['cusco-fc', 'Cusco Fútbol Club', 64, 1], ['qenda', 'Qenda', 50], ['asercont', 'Asercont', 50], ['artisano', 'Artisano', 54], ['nautica-1914', 'Náutica 1914', 40],
      ['true-ink', 'True Ink', 52], ['edianza', 'Edianza', 50], ['mandalika', 'Mandálika', 64, 1], ['zenith', 'Zenith', 50], ['zabe', 'Zabe', 50],
      ['romo', 'Romo', 32], ['macarena', 'Macarena', 50], ['eme', 'Eme', 58], ['gabriel-480', 'Gabriel 480', 32], ['hilton-garden-inn', 'Hilton Garden Inn Cusco', 40],
      ['raymi', 'Raymi', 38], ['alarde', 'Alarde', 38], ['mono-negro', 'Mono Negro', 48], ['cbc', 'Centro Bartolomé de las Casas', 32], ['bodega-italiana', 'Bodega Italiana', 32],
      ['paz-sur', 'Paz Sur', 30], ['turbonnett', 'Turbonnett', 30], ['neuro-vital', 'Neuro Vital', 30], ['totos-house', "Toto's House", 32], ['derza', 'Derza', 36],
      ['isepris', 'Isepris', 56], ['sugar', 'Sugar', 46], ['tusuy', 'Tusüy', 36], ['coderal', 'Coderal', 42], ['trgt', 'TRGT Agency', 60, 1],
      ['coco-saenz', 'Coco Sáenz', 36], ['calle-san-pablo', 'Calle San Pablo', 62], ['yrdgns', 'YRDGNS', 30], ['colectivo-23', 'Colectivo 23', 38], ['vladi-aranya', 'Vladi Aranya', 52]
    ];
    const els = marcas.map(([f, nombre, h, red], i) => {
      const s = document.createElement('div');
      s.className = 'sticker' + (red ? ' redondo' : '');
      s.style.setProperty('--h', h + 'px');
      s.style.setProperty('--r', ((i * 37) % 22 - 11) + 'deg');
      s.innerHTML = `<img src="assets/marcas/${f}.png" alt="${nombre}" loading="lazy">`;
      s.title = nombre;
      orb.appendChild(s);
      return { el: s, ang: (i / marcas.length) * Math.PI * 2, anillo: i % 2, libre: null };
    });
    const seccion = orb.closest('.marcas'), centro = $('.centro', seccion);
    let plano = false, R = null;
    const medir = () => {
      const W = orb.clientWidth, cw = centro.offsetWidth, ch = centro.offsetHeight;
      const rx0 = cw / 2 + 120, ry0 = ch / 2 + 95, rx1 = rx0 + 170, ry1 = ry0 + 120;
      plano = innerWidth <= 900 || rx1 > W / 2 - 80;
      seccion.classList.toggle('plana', plano);
      if (!plano) seccion.style.minHeight = (2 * ry1 + 200) + 'px'; else seccion.style.minHeight = '';
      R = { rx0, ry0, rx1, ry1 };
    };
    medir(); addEventListener('resize', medir);
    const movil = () => plano;
    let giro = 0, pausa = false;
    const coloca = () => {
      if (plano) return;
      const W = orb.clientWidth, H = orb.clientHeight;
      for (const s of els) {
        if (s.libre) { s.el.style.setProperty('--x', s.libre[0] + 'px'); s.el.style.setProperty('--y', s.libre[1] + 'px'); continue; }
        const rx = s.anillo ? R.rx1 : R.rx0, ry = s.anillo ? R.ry1 : R.ry0;
        const a = s.ang + giro * (s.anillo ? 1 : -1.3);
        const x = W / 2 + Math.cos(a) * rx - s.el.offsetWidth / 2, y = H / 2 + Math.sin(a) * ry - s.el.offsetHeight / 2;
        s.el.style.setProperty('--x', x + 'px'); s.el.style.setProperty('--y', y + 'px');
      }
    };
    const loop = () => { if (!pausa && !reduce) giro += .0009; coloca(); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    orb.addEventListener('pointerenter', () => pausa = true);
    orb.addEventListener('pointerleave', () => pausa = false);
    els.forEach(s => {
      s.el.addEventListener('pointerdown', e => {
        if (movil()) return;
        e.preventDefault(); s.el.setPointerCapture(e.pointerId); s.el.classList.add('arrastra');
        const r = orb.getBoundingClientRect(), x0 = parseFloat(s.el.style.getPropertyValue('--x')), y0 = parseFloat(s.el.style.getPropertyValue('--y'));
        const dx = e.clientX - r.left - x0, dy = e.clientY - r.top - y0;
        const mv = ev => { s.libre = [ev.clientX - r.left - dx, ev.clientY - r.top - dy]; };
        const up = () => { s.el.classList.remove('arrastra'); s.el.removeEventListener('pointermove', mv); };
        s.el.addEventListener('pointermove', mv); s.el.addEventListener('pointerup', up, { once: true });
      });
      s.el.addEventListener('dblclick', () => s.libre = null);
    });
  }


  // ---------- cabeza TV: sigue al cursor y cambia de canal ----------
  const tv = $('.tv');
  let tvCanal = () => {};
  if (tv) {
    const cabeza = $('.cabeza', tv), pant = $('.pantalla', tv), pal = $('.palabra', pant), cv = $('canvas', pant), g = cv.getContext('2d');
    // la cabeza mira hacia el cursor (giro desde el cuello)
    if (!reduce) addEventListener('pointermove', e => {
      const r = cabeza.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (innerWidth * .5)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (innerHeight * .5)));
      cabeza.style.setProperty('--rot', (dx * 11).toFixed(2) + 'deg');
      cabeza.style.setProperty('--tx', (dx * 14).toFixed(1) + 'px');
      cabeza.style.setProperty('--ty', (dy * 6).toFixed(1) + 'px');
    }, { passive: true });
    // estática de TV antigua
    let anim = 0;
    const estatica = (ms, alFinal) => {
      const t0 = performance.now(); cancelAnimationFrame(anim); pant.classList.add('canal');
      const W = cv.width, H = cv.height, img = g.createImageData(W, H);
      const cuadro = t => {
        const d = img.data, k = (t - t0) / ms, barra = ((t - t0) / 3) % H;
        for (let y = 0; y < H; y++) {
          const enBarra = Math.abs(y - barra) < 10, desplaza = enBarra ? (Math.random() * 30 | 0) : 0;
          for (let x = 0; x < W; x++) {
            const i = (y * W + ((x + desplaza) % W)) * 4, v = Math.random() * 255 * (enBarra ? 1.2 : 1);
            d[i] = v; d[i + 1] = v * .92; d[i + 2] = v * .85; d[i + 3] = 255;
          }
        }
        g.putImageData(img, 0, 0);
        if (k < .15 || k > .85) { g.fillStyle = `rgba(255,255,255,${k < .15 ? .55 - k * 3 : (k - .85) * 3})`; g.fillRect(0, 0, W, H); }
        if (k < 1) anim = requestAnimationFrame(cuadro); else { pant.classList.remove('canal'); alFinal && alFinal(); }
      };
      anim = requestAnimationFrame(cuadro);
    };
    tvCanal = palabra => {
      if (reduce) { pal.textContent = palabra; return; }
      estatica(420, () => {}); setTimeout(() => { if (palabra === '@logo') pal.innerHTML = '<span class="logo-ruido">' + LOGO + '</span>'; else pal.textContent = palabra; }, 200);
    };
    const palabras = (tv.dataset.palabras || 'hola|@logo|reels|tu marca|¿eco?|Cusco|ventas|¡clic!').split('|');
    let i = 0, pausaHasta = 0;
    if (!reduce) setInterval(() => { if (performance.now() < pausaHasta || document.hidden) return; i = (i + 1) % palabras.length; tvCanal(palabras[i]); }, 3000);
    tv.pausa = ms => pausaHasta = performance.now() + ms;
  }


  // ---------- teletexto: la caja de chat de la tele ----------
  $$('[data-ttx]').forEach(box => {
    const filas = $$('.fila-ttx', box), txt = $('.resp .txt', box), btnWa = $('[data-wa-ttx]', box);
    const ponWa = m => { if (btnWa) { btnWa.href = wa(m); btnWa.target = '_blank'; btnWa.rel = 'noopener'; } };
    ponWa(box.dataset.waDef);
    let escribe = 0;
    const tipea = (texto) => {
      clearInterval(escribe);
      if (reduce) { txt.textContent = texto; return; }
      let i = 0; txt.textContent = '';
      escribe = setInterval(() => { txt.textContent = texto.slice(0, ++i); if (i >= texto.length) clearInterval(escribe); }, 18);
    };
    const elige = f => {
      filas.forEach(x => x.setAttribute('aria-pressed', x === f));
      if (tv) tv.pausa(8000); tvCanal(f.dataset.tv || '¡ok!');
      tipea(f.dataset.r);
      ponWa(f.dataset.wa);
      btnWa && btnWa.classList.add('listo');
      // casetera: número de pista, carretes y contador
      const num = $('.num', box); if (num) num.textContent = String(filas.indexOf(f) + 1).padStart(2, '0');
      box.classList.add('sonando'); actual = filas.indexOf(f);
      const tit = $('.titulo-scroll', box); if (tit) tit.textContent = `${actual + 1}. RUIDO - ${$('.q', f).textContent.toUpperCase()} (${$('.t', f).textContent}) ***`;
      const sk = $('.seek i', box); if (sk) { sk.style.animation = 'none'; void sk.offsetWidth; sk.style.animation = ''; }
      const tiempo = $('.tiempo', box); clearInterval(reloj); let seg = 0;
      if (tiempo) { tiempo.textContent = '00:00'; reloj = setInterval(() => { seg++; tiempo.textContent = String(seg / 60 | 0).padStart(2, '0') + ':' + String(seg % 60).padStart(2, '0'); }, 1000); }
    };
    let actual = -1, reloj = 0;
    $('[data-prev]', box)?.addEventListener('click', () => elige(filas[(actual - 1 + filas.length) % filas.length]));
    $('[data-next]', box)?.addEventListener('click', () => elige(filas[(actual + 1) % filas.length]));
    filas.forEach(f => f.addEventListener('click', () => elige(f)));
    // atajo: teclas numéricas como un control remoto (1, 2, 3…)
    addEventListener('keydown', e => {
      if (e.target.closest?.('input,textarea')) return;
      const r = box.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const n = parseInt(e.key, 10); if (n >= 1 && n <= filas.length) elige(filas[n - 1]);
    });
  });

  // ---------- chat con la cabeza TV ----------
  $$('[data-chat]').forEach(win => {
    const opciones = $('.opciones', win);
    const destino = $('.respuesta', win);
    const respuestas = JSON.parse(win.dataset.chat);
    const dice = (html, quien) => { const b = document.createElement('div'); b.className = 'burbuja ' + quien; b.innerHTML = html; destino.appendChild(b); return b; };
    $$('.chip', opciones).forEach(ch => ch.addEventListener('click', () => {
      $$('.chip', opciones).forEach(c => c.setAttribute('aria-pressed', c === ch));
      destino.innerHTML = '';
      dice(ch.textContent, 'tu');
      if (tv) tv.pausa(7000); tvCanal('...');
      const esc = dice('<span class="escribiendo"><i></i><i></i><i></i></span>', 'ruido');
      setTimeout(() => {
        const r = respuestas[ch.dataset.k];
        esc.innerHTML = r.texto;
        tvCanal(r.tv || '¡sí!');
        const a = document.createElement('a'); a.className = 'btn rojo-b'; a.href = wa(r.wa); a.target = '_blank'; a.rel = 'noopener';
        a.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>${r.boton || 'Continuar en WhatsApp'}`;
        a.style.alignSelf = 'flex-start'; destino.appendChild(a);
      }, reduce ? 0 : 900);
    }));
  });

  // ---------- landing: el megáfono hace ruido ----------
  $$('.megafono').forEach(m => {
    const hero = m.closest('.hero');
    const gritos = ['@logo', '¡más ventas!', '¡reels!', '¡eco!', '¡te ven!'];
    let i = 0;
    const grita = e => {
      const r = hero.getBoundingClientRect(), mr = m.getBoundingClientRect();
      const x = mr.left - r.left + mr.width * .12, y = mr.top - r.top + mr.height * .3;
      for (let k = 0; k < 3; k++) { const o = document.createElement('span'); o.className = 'onda'; o.style.left = x + 'px'; o.style.top = y + 'px'; o.style.animationDelay = k * .14 + 's'; hero.appendChild(o); setTimeout(() => o.remove(), 1600); }
      const g = document.createElement('span'); g.className = 'grito'; { const t = gritos[i++ % gritos.length]; if (t === '@logo') g.innerHTML = '<span class="logo-ruido">' + LOGO + '</span>'; else g.textContent = t; } g.style.left = x - 160 + 'px'; g.style.top = y - 40 + 'px'; hero.appendChild(g); setTimeout(() => g.remove(), 1300);
      m.classList.remove('grita'); void m.offsetWidth; m.classList.add('grita');
    };
    m.addEventListener('click', grita);
    m.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); grita(); } });
  });

  // ---------- preguntas frecuentes como chat ----------
  $$('[data-faq]').forEach(box => {
    const destino = $('.respuesta', box);
    $$('.chip', box).forEach(ch => ch.addEventListener('click', () => {
      $$('.chip', box).forEach(c => c.setAttribute('aria-pressed', c === ch));
      destino.innerHTML = '';
      const q = document.createElement('div'); q.className = 'burbuja tu'; q.textContent = ch.textContent; destino.appendChild(q);
      const a = document.createElement('div'); a.className = 'burbuja ruido'; a.innerHTML = '<span class="escribiendo"><i></i><i></i><i></i></span>'; destino.appendChild(a);
      if (tv) tv.pausa(7000); tvCanal('...');
      setTimeout(() => { a.textContent = ch.dataset.r; tvCanal('¡ok!'); }, reduce ? 0 : 800);
    }));
  });
})();
