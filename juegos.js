'use strict';
/* Carrera de caballos y Pinta y adivina.
   Usa $, azar, codigo, leer, guardar, euros, nombres, cuentaAtras y confeti, definidos en index.html. */

const JUEGOS = {bingo:'🎱 Bingo', caballos:'🐎 Carrera de caballos', pinta:'🎨 Pinta y adivina'};
const crea = (tag, texto = '', clase = '') => { const e = document.createElement(tag); e.textContent = texto; e.className = clase; return e; };
const ORDINAL = n => n + 'º';

/* ───────── CABALLOS: dibujo ───────── */
// Un caballo es una lista de índices: [cuerpo, crin, manta, dibujo, adorno]
const CUADRA = [
  {n:'Pelo',   v:['#8a5228','#d9a55c','#f2ede4','#3a2c28','#8d8f98','#e58fb6','#6fb7e8','#7fcf8a','#a77be0','#f0c93a']},
  {n:'Crin',   v:['#2b1c14','#f4e3b2','#ffffff','#d62839','#ff8c1a','#ff5fa8','#2f7de0','#2aa866','#8a3ad6','#111111']},
  {n:'Manta',  v:['#d62839','#1f6fd0','#16803f','#f2b705','#8436b8','#ff7a00','#111111','#ffffff','#12a5a0','#e0559b']},
  {n:'Dibujo', v:['Liso','Manchas','Cebra','Estrella']},
  {n:'Adorno', v:['Nada','🎩','👑','🎅','🦄','🕶️','🎀','🌸']}
];
const caballoOk = c => CUADRA.map((p,i) => { const n = Array.isArray(c) ? Number(c[i]) : 0; return Number.isInteger(n) && n >= 0 && n < p.v.length ? n : 0; });
const caballoAzar = () => CUADRA.map(p => azar(p.v.length));
function caballoSVG(c){
  const [cu, cr, ma, di, ad] = caballoOk(c), pelo = CUADRA[0].v[cu], crin = CUADRA[1].v[cr], manta = CUADRA[2].v[ma];
  const osc = `color-mix(in srgb,${pelo} 72%,#000)`;
  const pata = (x, clase, color) => `<g class="${clase}"><rect x="${x}" y="50" width="8" height="32" rx="4" fill="${color}"/><rect x="${x-1}" y="78" width="11" height="6" rx="2" fill="#222"/></g>`;
  const dibujo = ['',
    '<g fill="#fff" opacity=".85"><ellipse cx="36" cy="40" rx="6" ry="5"/><ellipse cx="78" cy="48" rx="7" ry="5"/><ellipse cx="42" cy="53" rx="5" ry="3"/><ellipse cx="88" cy="30" rx="4" ry="5"/></g>',
    '<g stroke="#1b1b1b" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M34 33l-3 16M41 31l-2 26M76 34l3 22M83 36l3 13M84 24l9 5M88 16l8 5"/></g>',
    '<path d="M80 38l2.6 5.4 6 .8-4.4 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9-4.4-4.1 6-.8z" fill="#ffe08a"/>'][di];
  const adorno = ad === 0 ? '' : ad === 3 ? '<path d="M84 7Q88-14 72-17Q92-22 103 5Z" fill="#d62839"/><circle cx="72" cy="-16" r="4.5" fill="#fff"/><rect x="82" y="3" width="23" height="6" rx="3" fill="#fff"/>'
    : ad === 4 ? '<path d="M98 8L112-17L106 11Z" fill="#ffd24a" stroke="#b98a12" stroke-width="1"/>'
    : ad === 5 ? '<text x="90" y="23" font-size="19">🕶️</text>' : `<text x="81" y="6" font-size="23">${CUADRA[4].v[ad]}</text>`;
  return `<svg viewBox="0 -24 125 112" aria-hidden="true"><path d="M30 34C10 28 2 46 7 68C15 62 17 50 31 47Z" fill="${crin}"/>` +
    pata(38,'pb',osc) + pata(80,'pa',osc) +
    `<ellipse cx="60" cy="43" rx="34" ry="17" fill="${pelo}"/><path d="M72 36L87 9L103 20L93 50Z" fill="${pelo}"/>` +
    `<path d="M85 11Q94 1 103 10L118 25Q121 34 111 34L95 28Z" fill="${pelo}"/><path d="M89 9L91-3L98 7Z" fill="${pelo}"/>` +
    `<path d="M93 5C78 6 70 20 67 33L77 35C80 24 86 16 96 10Z" fill="${crin}"/>` + dibujo +
    pata(30,'pa',pelo) + pata(72,'pb',pelo) +
    `<path d="M47 26h22l3 24q-14 5-28 0z" fill="${manta}" stroke="#fff" stroke-width="2"/>` +
    `<circle cx="101" cy="16" r="3.4" fill="#fff"/><circle cx="102" cy="16" r="2" fill="#111"/><circle cx="114" cy="28" r="1.4" fill="#111"/>` + adorno + '</svg>';
}

/* ───────── CABALLOS: la rampa de feria ───────── */
// Medidas en unidades del lienzo. La bola sube, frena y cae; entra en un agujero si pasa por él lo bastante despacio.
// Cada fila se balancea a su ritmo (m = cuánto, w = velocidad) y los valores van saltando de un agujero a otro.
const FERIA = {W:300, H:440, R:11, G:620, x0:150, y0:398, valores:[5,3,3,1,-2], cambio:4500, sitios:[
  {x:150,y:72,r:18,v:160,m:85,w:2.3}, {x:86,y:158,r:20,v:210,m:52,w:-1.8}, {x:214,y:158,r:20,v:210,m:52,w:-1.8}, {x:92,y:268,r:23,v:245,m:52,w:1.5}, {x:208,y:268,r:23,v:245,m:52,w:1.5}]};
const barajar = l => { const a = [...l], b = []; while (a.length) b.push(a.splice(azar(a.length),1)[0]); return b; };
const hoyosEn = (seg, valores) => FERIA.sitios.map((h,i) => ({...h, x:h.x + h.m*Math.sin(h.w*seg), p:valores[i]}));
// Convierte el gesto (velocidad del dedo) en un tiro; muy flojo o hacia abajo no cuenta.
function lanzar(vx, vy){
  const f = Math.hypot(vx, vy);
  if (vy > -80 || f < 150) return null;
  const v = 280 + 520*(1 - Math.exp(-f/1800)), a = Math.max(-.9, Math.min(.9, Math.atan2(vx, -vy)));
  return {x:FERIA.x0, y:FERIA.y0, vx:v*Math.sin(a), vy:-v*Math.cos(a)};
}
// Avanza la bola; devuelve null si sigue rodando, o los puntos (negativos en la trampa, 0 si vuelve abajo sin entrar).
function pasoBola(b, dt, hoyos){
  const F = FERIA;
  b.vy += F.G*dt; b.x += b.vx*dt; b.y += b.vy*dt;
  if (b.x < F.R) { b.x = F.R; b.vx = Math.abs(b.vx)*.7; }
  if (b.x > F.W-F.R) { b.x = F.W-F.R; b.vx = -Math.abs(b.vx)*.7; }
  if (b.y < F.R) { b.y = F.R; b.vy = Math.abs(b.vy)*.5; }
  const v = Math.hypot(b.vx, b.vy);
  for (const h of hoyos) if (v < h.v && Math.hypot(b.x-h.x, b.y-h.y) < h.r) { b.hoyo = h; return h.p; }
  return b.y > F.H + F.R ? 0 : null;
}

/* ───────── CABALLOS: pantalla ───────── */
function hostCaballos(api){
  const {jugadores} = api, G = () => api.g().carrera;
  const nueva = (apuesta = 0, meta = 25) => ({id:codigo(6), fase:'espera', apuesta, meta, corr:{}, gana:''});
  api.g().carrera ||= nueva();
  if (G().fase === 'cuenta') G().fase = 'corre';
  let lider = '', hablado = 0;
  const calles = new Map();

  $('apuesta').onchange = () => { if (G().fase === 'espera') G().apuesta = Number($('apuesta').value); api.publicar(); api.pintar(); };
  $('meta').onchange = () => { if (G().fase === 'espera') G().meta = Number($('meta').value); api.publicar(); api.pintar(); };
  $('bCarrera').onclick = () => {
    const c = G();
    if (c.fase === 'fin') { api.g().carrera = nueva(c.apuesta, c.meta); api.publicar(); return api.pintar(); }
    if (c.fase !== 'espera' || jugadores.size < (c.apuesta ? 2 : 1)) return;
    c.corr = Object.fromEntries([...jugadores].map(([id,j]) => [id, {nombre:j.nombre, p:0, n:0, cab:j.cab, nc:j.nc}]));
    c.fase = 'cuenta'; lider = '';
    api.publicar(); api.pintar(); cuentaAtras(Date.now() + 3000); api.decir('Caballos a la salida');
    setTimeout(() => { if (G() === c && c.fase === 'cuenta') { c.fase = 'corre'; api.publicar(); api.pintar(); api.decir('¡Y arrancan!'); } }, 3000);
  };
  $('bAnular').onclick = () => {
    if (!confirm('¿Anular la carrera? No se cobrará nada.')) return;
    api.g().carrera = nueva(G().apuesta, G().meta); api.publicar(); api.pintar();
  };

  function accion(m){
    const c = G(), yo = c.corr[m.id], p = Math.floor(Number(m.p)), n = Number(m.n);  // n = tiro: los puntos pueden bajar por la trampa
    if (m.tipo !== 'puntos' || c.fase !== 'corre' || m.c !== c.id || !yo || !(n > (yo.n || 0)) || !Number.isFinite(p)) return;
    yo.n = n; yo.p = Math.max(0, Math.min(p, c.meta));
    if (yo.p >= c.meta) {
      c.fase = 'fin'; c.gana = m.id;
      if (c.apuesta) api.cobrar(c.corr, c.apuesta, m.id);
      confeti(); api.decir('¡Gana ' + yo.nombre + (yo.nc ? ' con ' + yo.nc : '') + '!'); api.publicar();
    } else {
      const [id, primero] = Object.entries(c.corr).sort((a,b) => b[1].p - a[1].p)[0];
      if (id !== lider && Date.now() - hablado > 5000) { lider = id; hablado = Date.now(); api.decir('¡' + (primero.nc || primero.nombre) + ' en cabeza!'); }
      api.publicarPronto();
    }
    api.pintar();
  }

  function pintar(){
    const c = G(), espera = c.fase === 'espera';
    const lista = espera ? [...jugadores].map(([id,j]) => [id, {nombre:j.nombre, p:0, cab:j.cab, nc:j.nc}]) : Object.entries(c.corr);
    lista.sort((a,b) => a[1].nombre.localeCompare(b[1].nombre) || (a[0] < b[0] ? -1 : 1));
    $('apuesta').value = c.apuesta; $('meta').value = c.meta;
    $('apuesta').disabled = $('meta').disabled = !espera;
    const faltan = jugadores.size < (c.apuesta ? 2 : 1);
    $('bCarrera').hidden = c.fase === 'cuenta' || c.fase === 'corre'; $('bAnular').hidden = !$('bCarrera').hidden;
    $('bCarrera').textContent = c.fase === 'fin' ? 'Otra carrera' : '🏁 Empezar carrera'; $('bCarrera').disabled = espera && faltan;
    const g = c.corr[c.gana];
    $('lemaCarrera').textContent = c.fase === 'fin' && g ? '🏆 ¡Gana ' + g.nombre + (g.nc ? ' con ' + g.nc : '') + '!' + (c.apuesta ? ' Se lleva ' + euros(c.apuesta * lista.length) : '')
      : espera ? (faltan ? (c.apuesta ? 'Hacen falta al menos 2 jugadores' : 'Esperando jugadores…') : 'Personalizad vuestro caballo en el móvil') : '¡Meted la bola… y cuidado con la trampa 💀!';
    for (const [id,e] of calles) if (!lista.some(x => x[0] === id)) { e.remove(); calles.delete(id); }
    $('pista').style.setProperty('--alto', `clamp(44px,calc((100vh - 270px)/${Math.max(lista.length,4)}),130px)`);
    lista.forEach(([id,j], i) => {
      let e = calles.get(id);
      if (!e) { e = crea('div','','calle'); e.append(crea('span','','rotulo'), crea('div','','corre')); calles.set(id, e); }
      if ($('pista').children[i] !== e) $('pista').insertBefore(e, $('pista').children[i] || null);
      const dib = caballoOk(j.cab).join();
      if (e.dataset.cab !== dib) { e.dataset.cab = dib; e.lastChild.innerHTML = caballoSVG(j.cab); }
      e.firstChild.textContent = j.nombre + (j.nc ? ' · ' + j.nc : '') + (espera ? '' : ' · ' + j.p + '/' + c.meta);
      e.lastChild.style.left = `calc((100% - 46px)*${j.p/c.meta} - ${j.p/c.meta} * var(--alto) * .75)`;
      e.lastChild.classList.toggle('galope', c.fase === 'corre'); e.classList.toggle('primero', id === c.gana);
    });
    $('sinCaballos').hidden = lista.length > 0;
  }
  return {accion, pintar, ocupado:() => ['cuenta','corre'].includes(G().fase),
    vista:() => { const c = G(); return {id:c.id, fase:c.fase, meta:c.meta, apuesta:c.apuesta, gana:c.gana, ganaNombre:c.corr[c.gana] ? c.corr[c.gana].nombre : '', p:Object.fromEntries(Object.entries(c.corr).map(([id,j]) => [id, j.p])), n:Object.fromEntries(Object.entries(c.corr).map(([id,j]) => [id, j.n || 0]))}; },
    bote:() => { const c = G(), n = c.fase === 'espera' ? jugadores.size : Object.keys(c.corr).length; return c.apuesta ? ['Bote ' + euros(c.apuesta*n), 'Todo para quien gane'] : ['Gratis', 'Esta carrera no mueve dinero']; }};
}

/* ───────── CABALLOS: móvil ───────── */
function movilCaballos(api){
  const {yo} = api;
  if (!yo.caballo) yo.caballo = caballoAzar();
  yo.caballo = caballoOk(yo.caballo);
  let mis = leer('feria') || {id:'', p:0, n:0}, c = null, bola = null, dedo = [], vivo = false, antes = 0, aviso = null, contada = '', colores = null, valores = FERIA.valores, reloj = 0, toca = 0;
  const lienzo = $('feria'), cx = lienzo.getContext('2d');
  const cambiado = () => { guardar('bingo-yo', yo); api.holaPronto(); cuadra(); };

  $('nombreCaballo').value = yo.nc || '';
  $('nombreCaballo').oninput = () => { yo.nc = $('nombreCaballo').value.trim().slice(0,16); guardar('bingo-yo', yo); api.holaPronto(); };
  $('caballoAzar').onclick = () => { yo.caballo = caballoAzar(); cambiado(); };
  function cuadra(){
    $('miCaballo').innerHTML = caballoSVG(yo.caballo);
    $('opciones').replaceChildren(...CUADRA.map((p,i) => {
      const f = crea('div','','fila'), d = crea('div');
      d.append(...p.v.map((v,k) => {
        const b = crea('button', i < 3 ? '' : v, yo.caballo[i] === k ? 'elegido' : '');
        if (i < 3) { b.style.background = v; b.setAttribute('aria-label', p.n + ' ' + (k+1)); }
        b.type = 'button'; b.onclick = () => { yo.caballo[i] = k; cambiado(); };
        return b;
      }));
      f.append(crea('b', p.n), d); return f;
    }));
  }
  cuadra();

  const enviar = () => { if (c && mis.id === c.id && mis.n) api.enviar('accion', {tipo:'puntos', c:c.id, p:mis.p, n:mis.n}); };
  setInterval(() => { if (vivo && ((c.n || {})[yo.id] || 0) < mis.n) enviar(); }, 1500);  // repite si el aviso se perdió

  function pinta(){
    const F = FERIA, k = lienzo.width / F.W;
    cx.setTransform(k,0,0,k,0,0);
    const fondo = cx.createLinearGradient(0,0,0,F.H); fondo.addColorStop(0, colores.a3); fondo.addColorStop(1, colores.a2);
    cx.fillStyle = fondo; cx.fillRect(0,0,F.W,F.H);
    cx.textAlign = 'center'; cx.textBaseline = 'middle';
    const salta = !bola && toca - reloj < .9 && Math.floor(reloj*8) % 2;  // parpadea justo antes de cambiar los valores
    for (const h of hoyosEn(reloj, valores)) {
      const trampa = h.p < 0;
      cx.beginPath(); cx.arc(h.x,h.y,h.r+4,0,7); cx.fillStyle = trampa ? '#ff2d2d' : h.p === 5 ? '#ffd700' : '#fff'; cx.fill();
      cx.beginPath(); cx.arc(h.x,h.y,h.r,0,7); cx.fillStyle = trampa ? '#5a0000' : '#120c08'; cx.fill();
      if (!salta) { cx.fillStyle = h.p === 5 ? '#ffd700' : '#fff'; cx.font = '900 ' + (h.p < 0 ? 15 : h.p === 5 ? 21 : 18) + 'px system-ui'; cx.fillText(trampa ? '💀' + h.p : '+' + h.p, h.x, h.y + 1); }
    }
    const b = bola || {x:F.x0, y:F.y0};
    if (!b.hoyo) { cx.beginPath(); cx.arc(b.x,b.y,F.R,0,7); const g = cx.createRadialGradient(b.x-4,b.y-4,1,b.x,b.y,F.R); g.addColorStop(0,'#fff'); g.addColorStop(1,'#c9c9d4'); cx.fillStyle = g; cx.fill(); }
    if (!bola) { cx.fillStyle = 'rgba(255,255,255,.85)'; cx.font = '700 14px system-ui'; cx.fillText('⬆ Desliza para lanzar', F.x0, F.y0 + 27); }
    if (aviso) { cx.lineWidth = 7; cx.strokeStyle = 'rgba(0,0,0,.65)'; cx.fillStyle = aviso.p < 0 ? '#ff7b7b' : aviso.p ? '#ffe08a' : '#fff'; cx.font = '900 44px system-ui'; const t = aviso.p < 0 ? '💀 ' + aviso.p : aviso.p ? '+' + aviso.p : '¡Uy!'; cx.strokeText(t, F.W/2, 215); cx.fillText(t, F.W/2, 215); }
  }
  function cuadro(t){
    if (!vivo) return;
    let dt = Math.min((t - antes)/1000 || 0, .1); antes = t;
    const ini = reloj, paso = dt; reloj += dt;
    if (!bola && reloj > toca) { valores = barajar(FERIA.valores); toca = reloj + FERIA.cambio/1000; }  // nunca con la bola en el aire
    for (; bola && !bola.hoyo && !bola.fuera && dt > 0; dt -= 1/240) {
      const r = pasoBola(bola, Math.min(dt, 1/240), hoyosEn(ini + paso - dt, valores));
      if (r === null) continue;
      if (!r) bola.fuera = true;
      aviso = {p:r}; setTimeout(() => { bola = null; aviso = null; }, r ? 450 : 200);
      if (r) { mis.p = Math.max(0, mis.p + r); mis.n++; guardar('feria', mis); enviar(); navigator.vibrate?.(r < 0 ? [80,50,80] : r*25); textos(); }
      break;
    }
    pinta(); requestAnimationFrame(cuadro);
  }
  const punto = e => { const r = lienzo.getBoundingClientRect(), k = FERIA.W/r.width; return {x:(e.clientX-r.left)*k, y:(e.clientY-r.top)*k, t:performance.now()}; };
  lienzo.onpointerdown = e => { try { lienzo.setPointerCapture(e.pointerId); } catch {} dedo = [punto(e)]; };
  lienzo.onpointermove = e => { if (dedo.length) { dedo.push(punto(e)); if (dedo.length > 30) dedo.shift(); } };
  lienzo.onpointercancel = () => { dedo = []; };
  lienzo.onpointerup = e => {
    if (!dedo.length) return;
    const fin = punto(e), ini = dedo.find(p => fin.t - p.t < 110) || dedo[dedo.length-1], dt = Math.max(fin.t - ini.t, 8)/1000;
    dedo = [];
    if (vivo && !bola) bola = lanzar((fin.x-ini.x)/dt, (fin.y-ini.y)/dt);
  };

  function textos(){
    const dentro = yo.id in c.p, mios = mis.id === c.id ? mis.p : 0;
    const puesto = 1 + Object.entries(c.p).filter(([id,p]) => id !== yo.id && (id === c.gana || p > mios)).length;
    $('marcha').textContent = c.fase === 'espera' ? 'Prepara tu caballo' + (c.apuesta ? ' · Apuesta ' + euros(c.apuesta) : '')
      : c.fase === 'fin' ? (c.gana === yo.id ? '🏆 ¡Has ganado!' + (c.apuesta ? ' ' + euros(c.apuesta*Object.keys(c.p).length) : '') : '🏁 Gana ' + c.ganaNombre + (dentro ? ' · Quedas ' + ORDINAL(puesto) : ''))
      : !dentro ? 'Carrera en marcha: entras en la siguiente' : c.fase === 'cuenta' ? '¡Preparados!' : Math.min(mios, c.meta) + ' / ' + c.meta + ' · Vas ' + ORDINAL(puesto);
  }
  function parar(){ vivo = false; bola = null; }
  function recibir(estado){
    c = estado.carrera; if (!c) return parar();
    if (mis.id !== c.id) { mis = {id:c.id, p:0, n:0}; guardar('feria', mis); }
    if (((c.n || {})[yo.id] || 0) > (mis.n || 0)) { mis.p = c.p[yo.id]; mis.n = c.n[yo.id]; }
    if (c.fase === 'cuenta' && contada !== c.id) { contada = c.id; cuentaAtras(Date.now() + 3000); }
    const corre = c.fase === 'corre' && yo.id in c.p;
    $('cuadra').hidden = !(c.fase === 'espera' || c.fase === 'fin' || !(yo.id in c.p)); lienzo.hidden = !corre;
    if (corre && !vivo) {
      const s = getComputedStyle(document.body); colores = Object.fromEntries(['a2','a3','acc'].map(k => [k, s.getPropertyValue('--'+k).trim()]));
      lienzo.width = 300*Math.min(3, Math.ceil(devicePixelRatio || 1)); lienzo.height = lienzo.width*440/300;
      vivo = true; bola = aviso = null; reloj = 0; valores = barajar(FERIA.valores); toca = FERIA.cambio/1000; antes = performance.now(); requestAnimationFrame(cuadro);
    } else if (!corre) parar();
    textos();
  }
  return {recibir, parar, privado:() => {}};
}

/* ───────── PINTA Y ADIVINA: común ───────── */
const PALABRAS = ('gato,perro,elefante,jirafa,tortuga,pingüino,cocodrilo,mariposa,araña,pulpo,tiburón,ballena,caracol,serpiente,mono,león,vaca,cerdo,gallina,rana,murciélago,dinosaurio,dragón,unicornio,' +
  'pizza,hamburguesa,helado,plátano,sandía,piña,huevo frito,tarta,paella,queso,zanahoria,croqueta,churros,café,palomitas,' +
  'casa,castillo,puente,faro,iglesia,molino,piscina,playa,volcán,isla,montaña,desierto,cueva,semáforo,ascensor,' +
  'coche,bicicleta,avión,barco,tren,cohete,helicóptero,submarino,moto,tractor,globo,patinete,' +
  'guitarra,piano,tambor,trompeta,teléfono,televisión,ordenador,reloj,paraguas,gafas,tijeras,llave,martillo,escalera,linterna,vela,cama,silla,lavadora,nevera,váter,ducha,cepillo de dientes,peine,mochila,maleta,sombrero,zapato,calcetín,bufanda,corbata,anillo,' +
  'sol,luna,arcoíris,nube,rayo,lluvia,árbol,flor,cactus,seta,fuego,' +
  'pirata,bruja,fantasma,robot,astronauta,payaso,policía,médico,bombero,princesa,vampiro,momia,sirena,superhéroe,futbolista,torero,' +
  'dormir,bailar,nadar,pescar,llorar,boda,cumpleaños,siesta,resaca,beso,suegra,ronquido,karaoke').split(',');
const PALABRAS_TEMA = {
  navidad:'árbol de Navidad,reno,Papá Noel,muñeco de nieve,trineo,turrón,villancico,belén,polvorón,pavo'.split(','),
  finano:'uvas,campanadas,champán,fuegos artificiales,confeti,matasuegras'.split(','), reyes:'camello,roscón,carbón,corona,Rey Mago,regalo'.split(','),
  carnaval:'disfraz,máscara,peluca,carroza,confeti'.split(','), valentin:'corazón,cupido,rosa,bombones,carta de amor'.split(','),
  pascua:'conejo,huevo de Pascua,torrija,mona de Pascua'.split(','), verano:'sombrilla,castillo de arena,flotador,medusa,chanclas,crema solar'.split(','),
  halloween:'calabaza,telaraña,cementerio,esqueleto,zombi,caldero'.split(','), cumple:'tarta de cumpleaños,piñata,globos,velas,regalo'.split(','), clasico:[]
};
const normal = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').trim().replace(/^(el|la|los|las|un|una|unos|unas) /,'').replace(/ +/g,'');
function distancia(a, b){
  let f = Array.from({length:b.length+1}, (_,i) => i);
  for (let i=1; i<=a.length; i++) { const n = [i]; for (let j=1; j<=b.length; j++) n[j] = Math.min(f[j]+1, n[j-1]+1, f[j-1] + (a[i-1] !== b[j-1])); f = n; }
  return f[b.length];
}
// El dibujo viaja en lotes numerados: {t:trazo, c:color, w:grosor, p:[x,y,…]}, {x:1} borra todo, {u:1} deshace el último trazo.
const TINTAS = ['#111111','#e02b3c','#ff8c1a','#f7cf1d','#1f9d4c','#1f6fd0','#8a3ad6','#8a5228','#ff8fc0','#ffffff'], GROSOR = [8,20,46];
function trazosDe(lotes){
  let t = [];
  for (const l of lotes) {
    if (!l) continue;
    if (l.x) t = []; else if (l.u) t.pop();
    else if (t.length && t[t.length-1].t === l.t) t[t.length-1].p.push(...l.p); else t.push({t:l.t, c:l.c, w:l.w, p:[...l.p]});
  }
  return t;
}
function dibujar(lienzo, trazos){
  const c = lienzo.getContext('2d'), k = lienzo.width/1000;
  c.setTransform(1,0,0,1,0,0); c.fillStyle = '#fff'; c.fillRect(0,0,lienzo.width,lienzo.height); c.setTransform(k,0,0,k,0,0);
  c.lineCap = c.lineJoin = 'round';
  for (const t of trazos) {
    c.strokeStyle = TINTAS[t.c] || '#111'; c.lineWidth = GROSOR[t.w] || 8; c.beginPath(); c.moveTo(t.p[0], t.p[1]);
    for (let i=2; i<t.p.length; i+=2) c.lineTo(t.p[i], t.p[i+1]);
    if (t.p.length < 4) c.lineTo(t.p[0]+.1, t.p[1]);
    c.stroke();
  }
}
const loteOk = l => l && typeof l === 'object' && (l.x || l.u || (Array.isArray(l.p) && l.p.length > 1 && l.p.length < 400 && l.p.length % 2 === 0 && l.p.every(Number.isFinite)));

/* ───────── PINTA Y ADIVINA: pantalla ───────── */
function hostPinta(api){
  const {jugadores} = api, G = () => api.g().pinta;
  const nueva = (seg = 90, vueltas = 1) => ({fase:'espera', seg, vueltas, orden:[], turno:-1, r:'', dibuja:'', nombre:'', palabra:'', ve:[], hasta:0, cambios:0, aciertan:[], puntos:{}, usadas:[]});
  api.g().pinta ||= nueva();
  const carga = Date.now();
  let fijo = [], lotes = [], sesion = '', total = 0, vistos = new Set(), intentos = [], pedido = 0, sucio = true;
  const lienzo = $('pizarra'); lienzo.width = 1200; lienzo.height = 900;
  const limpiar = () => { fijo = []; lotes = []; sesion = ''; total = 0; vistos = new Set(); intentos = []; sucio = true; };
  const nombreDe = id => jugadores.has(id) ? jugadores.get(id).nombre : (G().puntos[id] || ['?'])[0];
  const sumar = (id, n) => { const p = G().puntos[id] ||= [nombreDe(id), 0]; p[1] += n; };
  const mandarPalabra = () => { const p = G(); if (p.fase === 'dibuja') api.enviar('privado/' + p.dibuja, {palabra:p.palabra, r:p.r, cambios:p.cambios}); };

  function elegir(){
    const p = G(), todas = [...PALABRAS, ...(PALABRAS_TEMA[temaPuesto] || []), ...(PALABRAS_TEMA[temaPuesto] || [])];
    let libres = todas.filter(x => !p.usadas.includes(x));
    if (!libres.length) { p.usadas = []; libres = todas; }
    p.palabra = libres[azar(libres.length)]; p.usadas.push(p.palabra); p.ve = [];
  }
  function siguiente(){
    const p = G();
    for (const id of jugadores.keys()) if (!p.orden.includes(id)) p.orden.push(id);  // quien llega tarde también dibuja
    p.tarde ||= {}; p.turno++;
    while (p.turno < p.orden.length && !jugadores.has(p.orden[p.turno])) {   // quien no está no pierde el turno: pasa al final, una vez
      const id = p.orden[p.turno++]; if (!p.tarde[id]) { p.tarde[id] = 1; p.orden.push(id); }
    }
    limpiar(); p.aciertan = [];
    if (p.turno >= p.orden.length) {
      p.fase = 'fin'; const t = Object.values(p.puntos).sort((a,b) => b[1]-a[1]);
      const mejores = t.filter(x => x[1] === t[0][1]).map(x => x[0]);
      if (mejores.length) { confeti(); api.decir((mejores.length > 1 ? 'Ganan ' : 'Gana ') + nombres(mejores)); }
    } else {
      p.fase = 'dibuja'; p.dibuja = p.orden[p.turno]; p.nombre = nombreDe(p.dibuja); p.r = codigo(6); p.cambios = 0;
      elegir(); p.hasta = Date.now() + p.seg*1000; mandarPalabra(); api.decir('Dibuja ' + p.nombre);
    }
    api.publicar(); api.pintar();
  }
  function acabar(){
    const p = G(); if (p.fase !== 'dibuja') return;
    p.fase = 'pausa'; api.decir('Era ' + p.palabra); api.publicar(); api.pintar();
  }
  $('segundos').onchange = () => { G().seg = Number($('segundos').value); api.publicar(); };
  $('vueltas').onchange = () => { G().vueltas = Number($('vueltas').value); api.publicar(); };
  $('bPinta').onclick = () => {
    const p = G();
    if (p.fase === 'dibuja') return acabar();
    if (p.fase === 'pausa') return siguiente();
    if (jugadores.size < 2) return;
    const n = api.g().pinta = {...nueva(p.seg, p.vueltas), usadas:p.usadas, tarde:{}};
    for (let v=0; v<n.vueltas; v++) { const ids = [...jugadores.keys()]; while (ids.length) n.orden.push(ids.splice(azar(ids.length),1)[0]); }
    for (const [id,j] of jugadores) n.puntos[id] = [j.nombre, 0];
    siguiente();
  };
  $('bAcabarPinta').onclick = () => { if (confirm('¿Terminar el juego ya?')) { G().turno = 1e6; siguiente(); } };

  function accion(m){
    const p = G(); if (p.fase !== 'dibuja' || m.r !== p.r) return;
    if (m.tipo === 'otra' && m.id === p.dibuja && p.cambios < 2 && m.k === p.cambios) {
      p.cambios++; limpiar(); elegir(); mandarPalabra(); api.publicar(); return api.pintar();
    }
    if (m.tipo !== 'intento' || m.id === p.dibuja || typeof m.texto !== 'string') return;
    const texto = m.texto.slice(0,30), a = normal(texto), b = normal(p.palabra);
    if (!a) return;
    const res = a === b ? 'si' : b.length > 3 && distancia(a,b) === 1 ? 'casi' : 'no';
    api.enviar('privado/' + m.id, {k:m.k, res});
    if (vistos.has(m.k) || p.aciertan.includes(m.id)) return;
    vistos.add(m.k);
    if (res === 'si') {
      const n = Math.max(3, 10 - 2*p.aciertan.length); p.aciertan.push(m.id); sumar(m.id, n); sumar(p.dibuja, 4);
      intentos.unshift('✅ ' + nombreDe(m.id) + ' lo ha acertado (+' + n + ')'); api.decir('¡' + nombreDe(m.id) + ' acierta!');
      if (Date.now() - carga > 7000 && [...jugadores.keys()].every(id => id === p.dibuja || p.aciertan.includes(id))) return acabar();
      api.publicar();
    } else intentos.unshift(nombreDe(m.id) + ': ' + (res === 'casi' ? '¡casi!' : texto));
    api.pintar();
  }
  function trazo(m){
    const p = G(); if (p.fase !== 'dibuja' || m.id !== p.dibuja || m.r !== p.r || !Array.isArray(m.l) || !Number.isInteger(m.d) || m.d < 0 || m.d > 20000) return;
    if (m.s !== sesion) { fijo = [...fijo, ...lotes]; lotes = []; total = 0; sesion = m.s; }  // recargó el móvil: se conserva lo dibujado
    m.l.forEach((l,i) => { if (loteOk(l) && !lotes[m.d+i]) { lotes[m.d+i] = l; sucio = true; } });
    total = Math.max(total, m.d + m.l.length);
  }
  function saludo(m){
    const p = G(); if (p.fase !== 'dibuja' || m.id !== p.dibuja) return;
    if (m.tr && m.tr[0] === p.r) { if (m.tr[1] === sesion || !sesion) { sesion = m.tr[1]; total = Math.max(total, Math.min(20000, Number(m.tr[2]) || 0)); } } else mandarPalabra();
  }
  setInterval(() => {
    const p = G(); if (api.g().modo !== 'pinta') return;
    if (sucio) { sucio = false; dibujar(lienzo, trazosDe([...fijo, ...lotes])); }
    if (p.fase !== 'dibuja') return;
    const resta = p.hasta - Date.now();
    if (resta <= 0) return acabar();
    $('reloj').textContent = Math.ceil(resta/1000) + ' s';
    const letras = [...p.palabra].map((l,i) => l === ' ' ? -1 : i).filter(i => i >= 0), quiero = letras.length < 4 ? 0 : resta < p.seg*250 ? 2 : resta < p.seg*500 ? 1 : 0;
    if (p.ve.length < quiero) { const ocultas = letras.filter(i => !p.ve.includes(i)); p.ve.push(ocultas[azar(ocultas.length)]); api.publicar(); api.pintar(); }
    if (total && Date.now() - pedido > 900) {  // recupera los lotes que se hayan perdido
      const faltan = []; for (let i=0; i<total && faltan.length<60; i++) if (!lotes[i]) faltan.push(i);
      if (faltan.length) { pedido = Date.now(); api.enviar('privado/' + p.dibuja, {pide:faltan, s:sesion}); }
    }
  }, 120);

  const pista = () => { const p = G(); return [...p.palabra].map((l,i) => l === ' ' ? ' ' : p.fase !== 'dibuja' || p.ve.includes(i) ? l.toUpperCase() : '_').join(''); };
  function pintar(){
    const p = G(), dentro = p.fase === 'dibuja' || p.fase === 'pausa';
    $('segundos').value = p.seg; $('vueltas').value = p.vueltas;
    $('segundos').parentElement.hidden = $('vueltas').parentElement.hidden = dentro;
    $('bPinta').textContent = p.fase === 'dibuja' ? 'Saltar turno' : p.fase === 'pausa' ? 'Siguiente turno ▶' : p.fase === 'fin' ? 'Jugar otra vez' : '🎨 Empezar';
    $('bPinta').disabled = !dentro && jugadores.size < 2; $('bAcabarPinta').hidden = !dentro; $('reloj').hidden = p.fase !== 'dibuja';
    const orden = Object.entries(p.puntos).sort((a,b) => b[1][1]-a[1][1]), mejores = orden.filter(x => x[1][1] === orden[0][1][1]).map(x => x[1][0]);
    $('lemaPinta').textContent = p.fase === 'dibuja' ? '✏️ Dibuja ' + p.nombre : p.fase === 'pausa' ? 'La palabra era:' : p.fase === 'fin' ? '🏆 ' + (mejores.length > 1 ? 'Ganan ' : 'Gana ') + nombres(mejores)
      : jugadores.size < 2 ? 'Hacen falta al menos 2 jugadores' : 'Uno dibuja en su móvil y el resto adivina';
    $('pista2').textContent = dentro ? pista() : '';
    $('puntosPinta').replaceChildren(...orden.map(([id,[n,x]]) => { const li = crea('li','', p.aciertan.includes(id) ? 'si' : ''); li.append(crea('span', (id === p.dibuja && dentro ? '✏️ ' : '') + n), crea('b', x)); return li; }));
    $('intentos').replaceChildren(...intentos.slice(0,9).map(t => crea('li', t)));
  }
  return {accion, trazo, saludo, pintar, ocupado:() => ['dibuja','pausa'].includes(G().fase),
    vista:() => { const p = G(); return {fase:p.fase, r:p.r, dibuja:p.dibuja, nombre:p.nombre, pista:p.fase === 'dibuja' || p.fase === 'pausa' ? pista() : '', aciertan:p.aciertan, puntos:p.puntos, resta:Math.max(0, p.hasta - Date.now())}; },
    bote:() => ['Por puntos', 'Este juego no mueve dinero']};
}

/* ───────── PINTA Y ADIVINA: móvil ───────── */
function movilPinta(api){
  const {yo} = api, lienzo = $('papel'), s = codigo(6);
  lienzo.width = 1000; lienzo.height = 750;
  let p = null, r = '', lotes = [], trazo = 0, actual = null, enviado = 0, color = 0, grosor = 0, palabra = '', cambios = 0, fin = 0, mios = [];
  const dibujo = () => p && p.fase === 'dibuja' && p.dibuja === yo.id;
  const mandar = (d, l) => l.length && api.enviar('trazo', {r, s, d, l});
  function anadir(l){ lotes.push(l); dibujar(lienzo, trazosDe(lotes)); }
  // Cada envío repite el lote anterior: si se pierde uno, llega con el siguiente.
  function vaciar(){
    if (actual && actual.p.length) { lotes.push(actual); actual = {...actual, p:[]}; }
    if (enviado < lotes.length) { const d = Math.max(0, enviado-1); mandar(d, lotes.slice(d)); enviado = lotes.length; }
  }
  setInterval(() => { if (dibujo()) vaciar(); }, 160);
  const punto = e => { const b = lienzo.getBoundingClientRect(); return [Math.round((e.clientX-b.left-4)/(b.width-8)*1000), Math.round((e.clientY-b.top-4)/(b.height-8)*750)]; };
  const pinta = () => dibujar(lienzo, trazosDe(actual && actual.p.length ? [...lotes, actual] : lotes));
  let ult = [0,0];
  lienzo.onpointerdown = e => { if (!dibujo()) return; try { lienzo.setPointerCapture(e.pointerId); } catch {} ult = punto(e); actual = {t:++trazo, c:color, w:grosor, p:[...ult]}; pinta(); };
  lienzo.onpointermove = e => { if (!actual) return; const q = punto(e); if (Math.hypot(q[0]-ult[0], q[1]-ult[1]) < 6) return; actual.p.push(...q); ult = q; if (actual.p.length > 300) vaciar(); pinta(); };
  lienzo.onpointerup = lienzo.onpointercancel = () => { if (!actual) return; vaciar(); actual = null; setTimeout(() => { if (dibujo()) mandar(Math.max(0, lotes.length-3), lotes.slice(-3)); }, 500); };
  const util = () => {
    $('tintas').replaceChildren(...TINTAS.map((c,i) => { const b = crea('button', i === 9 ? '🧽' : '', color === i ? 'elegido' : ''); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', i === 9 ? 'Goma' : 'Color ' + (i+1)); b.onclick = () => { color = i; util(); }; return b; }));
    $('grosores').replaceChildren(...['Fino','Medio','Gordo'].map((t,i) => { const b = crea('button', t, grosor === i ? 'elegido' : ''); b.type = 'button'; b.onclick = () => { grosor = i; util(); }; return b; }),
      ...[['↩︎ Deshacer',{u:1}],['🗑️ Borrar',{x:1}]].map(([t,l]) => { const b = crea('button', t); b.type = 'button'; b.onclick = () => { if (dibujo() && lotes.length) anadir({...l}); }; return b; }));
  };
  util();
  $('otraPalabra').onclick = () => { if (dibujo() && cambios < 2) api.enviar('accion', {tipo:'otra', r, k:cambios}); };
  function verPalabra(){ $('palabra').textContent = palabra || '…'; $('otraPalabra').hidden = cambios >= 2; $('otraPalabra').textContent = 'Otra palabra (' + (2-cambios) + ')'; }
  function borrarTodo(){ lotes.length = 0; actual = null; enviado = 0; dibujar(lienzo, []); }

  function verMios(){ $('mios').replaceChildren(...mios.slice(0,6).map(x => crea('li', (x.res === 'si' ? '✅ ' : x.res === 'casi' ? '🔥 ¡Casi! ' : x.res === 'no' ? '❌ ' : '… ') + x.texto))); }
  $('adivina').querySelector('form').onsubmit = e => {
    e.preventDefault();
    const texto = $('respuesta').value.trim(); if (!texto || !p || p.fase !== 'dibuja') return;
    const x = {k:codigo(8), texto, res:'', r}; mios.unshift(x); $('respuesta').value = ''; verMios();
    let n = 6; const ir = () => { if (x.res || x.r !== r || !n--) return; api.enviar('accion', {tipo:'intento', r, k:x.k, texto}); setTimeout(ir, 1500); }; ir();
  };
  function privado(m){
    if (m.palabra && m.r) { if (m.r === r && m.cambios !== cambios) borrarTodo(); if (m.r === r || !r) { palabra = m.palabra; cambios = m.cambios; } else pendiente = m; verPalabra(); }
    if (Array.isArray(m.pide) && m.s === s) {   // reenvía lo perdido, juntando los lotes seguidos
      const faltan = m.pide.slice(0,60).filter(i => lotes[i]);
      while (faltan.length) { const d = faltan.shift(), l = [lotes[d]]; while (l.length < 10 && faltan[0] === d + l.length) l.push(lotes[faltan.shift()]); mandar(d, l); }
    }
    if (m.k && m.res) { const x = mios.find(y => y.k === m.k); if (x) { x.res = m.res; verMios(); } }
  }
  let pendiente = null;
  setInterval(() => { if (p && p.fase === 'dibuja') $('relojMovil').textContent = '⏱ ' + Math.max(0, Math.ceil((fin - Date.now())/1000)) + ' s'; }, 250);

  function recibir(estado){
    p = estado.pinta; if (!p) return;
    fin = Date.now() + p.resta;
    if (p.r !== r) { r = p.r; palabra = ''; cambios = 0; mios = []; borrarTodo(); verMios(); $('respuesta').value = ''; if (pendiente && pendiente.r === r) { palabra = pendiente.palabra; cambios = pendiente.cambios; } pendiente = null; verPalabra(); if (dibujo()) { navigator.vibrate?.(200); api.teToca(); api.hola(); } }
    const acerte = p.aciertan.includes(yo.id), jugando = p.fase === 'dibuja';
    $('lapiz').hidden = !dibujo(); $('adivina').hidden = !(jugando && !dibujo() && !acerte); $('relojMovil').hidden = !jugando;
    $('pistaMovil').textContent = jugando && dibujo() ? '' : p.pista;
    $('turno').textContent = jugando ? (dibujo() ? '✏️ Te toca dibujar:' : acerte ? '✅ ¡Acertaste!' : 'Dibuja ' + p.nombre + '. ¿Qué es?') : p.fase === 'pausa' ? 'La palabra era:' : p.fase === 'fin' ? '🏁 Fin del juego' : 'Esperando a que empiece…';
    $('puntosMovil').hidden = dibujo();
    $('puntosMovil').replaceChildren(...Object.entries(p.puntos).sort((a,b) => b[1][1]-a[1][1]).map(([id,[n,x]]) => { const li = crea('li'); li.append(crea('span', n + (id === yo.id ? ' (tú)' : '')), crea('b', x)); return li; }));
  }
  return {recibir, privado, parar:() => {}, extra:() => dibujo() && palabra ? {tr:[r, s, lotes.length]} : {}};
}
