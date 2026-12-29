'use strict';
/* Trivial de tablero: por turnos, dado, seis categorías y quesitos. Gana quien reúne los quesitos y acierta en el centro.
   Usa crea, barajar, FICHAS, leerBanco (trivial.js, juegos.js) y lo común de index.html. */
JUEGOS.quesitos = '🧠 Trivial';
// n = nombre (el mismo que en preguntas.js), c = color, t = color del texto encima
const CATS = [
  {n:'🌍 Geografía', c:'#2f7de0', t:'#fff'}, {n:'🎬 Espectáculos', c:'#e0559b', t:'#fff'}, {n:'🏛️ Historia', c:'#f2c21a', t:'#222'},
  {n:'🎨 Arte y literatura', c:'#8a4fc4', t:'#fff'}, {n:'🔬 Ciencia y naturaleza', c:'#2a9d50', t:'#fff'}, {n:'⚽ Deportes', c:'#f07c1c', t:'#222'}];
const JUGADORES_COLOR = ['#e63946','#1d9bf0','#ffd166','#06d6a0','#b15bff','#ff8c42','#f5f5f5','#ff5fa2','#7f5539','#9be564','#00c2c7','#8d99ae'];

/* ───────── El tablero ─────────
   Casillas 0-35: el aro (cada 6 hay una de quesito). 36-59: seis radios de 4, de fuera a dentro. 60: el centro. */
const CENTRO = 60;
const CASILLAS = Array.from({length:61}, (_,i) => {
  if (i === CENTRO) return {tipo:'centro', cat:-1, vec:[0,1,2,3,4,5].map(s => 39 + s*4), x:500, y:500};
  const s = i < 36 ? Math.floor(i/6) : Math.floor((i-36)/4), k = i < 36 ? i % 6 : (i-36) % 4;
  const ang = (i < 36 ? i*10 : s*60) * Math.PI/180, radio = i < 36 ? 425 : 336 - k*67;
  const c = {x:500 + radio*Math.sin(ang), y:500 - radio*Math.cos(ang)};
  if (i >= 36) return {...c, tipo:'cat', cat:(s + [3,1,5,2][k]) % 6, vec:[k ? i-1 : s*6, k < 3 ? i+1 : CENTRO]};
  const vec = [(i+1) % 36, (i+35) % 36];
  if (!k) return {...c, tipo:'sede', cat:s, vec:[...vec, 36 + s*4]};
  return k === 3 ? {...c, tipo:'otra', cat:-1, vec} : {...c, tipo:'cat', cat:(s + [0,2,4,0,3,5][k]) % 6, vec};
});
// Todos los sitios a los que se llega con n pasos exactos sin darse la vuelta, cada uno con su camino.
function destinos(desde, n){
  const fin = new Map(), andar = (p, antes, camino) => {
    if (camino.length === n) { if (p !== desde && !fin.has(p)) fin.set(p, camino); return; }
    for (const v of CASILLAS[p].vec) if (v !== antes) andar(v, p, [...camino, v]);
  };
  andar(desde, -1, []);
  return [...fin].map(([p,camino]) => ({p, camino}));
}
function sector(cx, cy, r1, r2, a, b){   // trozo de aro entre dos ángulos (en grados, 0 = arriba)
  const p = (r,g) => (cx + r*Math.sin(g*Math.PI/180)).toFixed(1) + ' ' + (cy - r*Math.cos(g*Math.PI/180)).toFixed(1);
  return `M${p(r1,a)}L${p(r2,a)}A${r2} ${r2} 0 0 1 ${p(r2,b)}L${p(r1,b)}${r1 ? `A${r1} ${r1} 0 0 0 ${p(r1,a)}` : ''}Z`;
}
const quesoSVG = tiene => `<svg class="queso" viewBox="0 0 100 100" role="img" aria-label="${tiene.length} quesitos"><circle cx="50" cy="50" r="49" fill="#fff"/>` +
  CATS.map((c,i) => `<path d="${sector(50,50,0,46,i*60+1.5,i*60+58.5)}" fill="${tiene.includes(i) ? c.c : '#cfd3da'}"/>`).join('') + '</svg>';
function tableroSVG(){
  const suelo = CASILLAS.map((k,i) => {
    if (i === CENTRO) return '<circle cx="500" cy="500" r="101" class="casilla" fill="#fff"/><text x="500" y="536" font-size="100" text-anchor="middle">⭐</text>';
    const color = k.tipo === 'otra' ? '#e9ecf2' : CATS[k.cat].c;
    if (i >= 36) { const s = Math.floor((i-36)/4), j = (i-36) % 4; return `<rect class="casilla" x="463" y="${500-370+j*67}" width="74" height="67" fill="${color}" transform="rotate(${s*60} 500 500)"/>`; }
    return `<path class="casilla${k.tipo === 'sede' ? ' sede' : ''}" d="${sector(500,500,k.tipo === 'sede' ? 362 : 370,k.tipo === 'sede' ? 494 : 480,i*10-5,i*10+5)}" fill="${color}"/>` +
      (k.tipo === 'otra' ? `<text x="${k.x}" y="${k.y+15}" font-size="42" text-anchor="middle">🎲</text>` : '');
  });
  // las casillas de quesito van encima, con su cuña blanca
  const sedes = CASILLAS.filter(k => k.tipo === 'sede').map(k => `<path d="${sector(0,30,0,56,-28,28)}" fill="#fff" opacity=".92" transform="translate(${k.x} ${k.y}) rotate(${k.cat*60})"/>`);
  return `<svg viewBox="0 0 1000 1000" aria-hidden="true">${suelo.filter((_,i) => i >= 36 || i % 6).join('')}${suelo.filter((_,i) => i < 36 && !(i % 6)).join('')}${sedes.join('')}<g id="fichasQ"></g><g id="marcasQ"></g></svg>`;
}
// Lo que cambia encima del tablero: los caminos posibles y las fichas. Sirve igual en la pantalla y en el móvil.
function dibujarDestinos(desde, dest, r){
  const punto = p => CASILLAS[p].x.toFixed(1) + ',' + CASILLAS[p].y.toFixed(1);
  $('marcasQ').innerHTML = dest.map(d => `<polyline class="ruta" points="${[desde, ...d.camino].map(punto).join(' ')}"/>`).join('') +
    dest.map((d,i) => `<g data-i="${i}" transform="translate(${punto(d.p)})"><circle r="${r*1.5}" fill="transparent"/><circle r="${r}" class="destino"/><text y="${r*.48}" font-size="${r*1.36}" font-weight="900" text-anchor="middle" fill="#fff">${i+1}</text></g>`).join('');
}
function dibujarFichas(gente, activa){
  const capa = $('fichasQ'), porCasilla = {};
  for (const f of gente) (porCasilla[f.pos] ||= []).push(f.id);
  for (const e of [...capa.children]) if (!gente.some(f => f.id === e.dataset.id)) e.remove();
  for (const f of gente) {
    const k = CASILLAS[f.pos], grupo = porCasilla[f.pos], n = grupo.length, a = grupo.indexOf(f.id)/n*2*Math.PI, sep = n < 2 ? 0 : f.pos === CENTRO ? 58 : 19;
    let e = [...capa.children].find(x => x.dataset.id === f.id);
    if (!e) {
      e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.dataset.id = f.id;
      e.innerHTML = '<circle r="27" stroke="#111" stroke-width="4"/><text y="10" font-size="27" font-weight="900" text-anchor="middle" fill="#111"></text>'; capa.append(e);
    }
    e.firstChild.setAttribute('fill', JUGADORES_COLOR[f.c]); e.lastChild.textContent = [...f.n].slice(0,2).join('');
    e.setAttribute('class', f.id === activa ? 'ficha-q activa' : 'ficha-q');
    e.style.transform = `translate(${k.x + sep*Math.sin(a)}px,${k.y - sep*Math.cos(a)}px)`;
  }
  const suya = [...capa.children].find(x => x.dataset.id === activa); if (suya && suya !== capa.lastChild) capa.append(suya);
}
// Flecha del primer paso, tal como se ve en el tablero.
const flecha = (desde, hacia) => { const a = CASILLAS[desde], b = CASILLAS[hacia]; return ['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(b.y-a.y, b.x-a.x)/(Math.PI/4)) + 8) % 8]; };
const DADOS = ['','⚀','⚁','⚂','⚃','⚄','⚅'];

/* ───────── Pantalla ───────── */
function hostQuesitos(api){
  const {jugadores} = api, G = () => api.g().quesitos, carga = Date.now(), PRISA = window.QUESITOS_PRISA || 1, seg = s => s*1000*PRISA;
  const nueva = (tiempo = 30, meta = 3) => ({fase:'espera', tiempo, meta, orden:[], turno:-1, id:'', fichas:{}, dado:0, dest:[], camino:[], r:'', cat:-1, q:'', ops:[], ok:-1, mia:-1, final:false, premio:false, lema:'', gana:'', hasta:0, usadas:[]});
  api.g().quesitos ||= nueva();
  const {banco} = leerBanco();
  $('tableroQ').insertAdjacentHTML('afterbegin', tableroSVG());
  const yo = () => G().fichas[G().id], listo = f => f.q.length >= G().meta;
  const paso = (fase, s, cosas = {}) => { Object.assign(G(), {fase, r:codigo(6), hasta:Date.now() + seg(s)}, cosas); api.publicar(); api.pintar(); };
  function apuntarNuevos(){   // quien llega tarde se pone a la cola
    const t = G();
    for (const [id,j] of jugadores) if (!t.fichas[id]) { t.fichas[id] = {n:j.nombre, pos:CENTRO, q:[], c:t.orden.length % JUGADORES_COLOR.length}; t.orden.push(id); }
  }
  function turnoDe(id){
    const t = G(); t.id = id; t.falta = 0; const f = yo();
    api.decir(f.n + ', tira el dado'); paso('tirar', 25, {dado:0, dest:[], lema:'Tira ' + f.n});
  }
  function siguiente(){
    const t = G(); apuntarNuevos();
    for (let k=1; k<=t.orden.length; k++) {   // solo se salta a quien ya faltó en su turno anterior y sigue sin aparecer
      const i = (t.turno + k) % t.orden.length, id = t.orden[i], f = t.fichas[id];
      if (jugadores.has(id)) f.aus = false;
      if (!f.aus) { t.turno = i; return turnoDe(id); }
    }
    t.hasta = Date.now() + 3000;   // no hay nadie conectado: se espera
  }
  function tirar(){ paso('dado', 1.3, {dado:1 + azar(6), lema:yo().n + ' tira…'}); }
  function elegirCasilla(){ const t = G(); api.decir(String(t.dado)); paso('mueve', 30, {dest:destinos(yo().pos, t.dado), lema:'Un ' + t.dado + '. ¿Adónde va ' + yo().n + '?'}); }
  function ir(i){ const t = G(), d = t.dest[i]; paso('anda', .35, {camino:[...d.camino], dest:[], lema:yo().n + ' avanza ' + t.dado}); }
  function llegar(){
    const t = G(), f = yo(), k = CASILLAS[f.pos];
    if (k.tipo === 'otra') { api.decir('Tira otra vez'); return paso('tirar', 25, {dado:0, lema:'🎲 ¡' + f.n + ' tira otra vez!'}); }
    if (k.tipo !== 'centro') return preguntar(k.cat, false);
    if (listo(f)) {   // la última categoría la eligen los rivales; quien juega en solitario, al azar
      if (![...jugadores.keys()].some(id => id !== t.id && t.fichas[id])) return preguntar(azar(6), true);
      api.decir('Rivales de ' + f.n + ', elegid la categoría final'); return paso('rival', 25, {lema:'⭐ Los rivales de ' + f.n + ' eligen la categoría final'});
    }
    api.decir(f.n + ', elige categoría'); paso('cat', 25, {lema:f.n + ' elige categoría'});
  }
  function preguntar(cat, final){
    const t = G(), f = yo(), todas = banco[CATS[cat].n] || Object.values(banco).flat();
    let libres = todas.filter(p => !t.usadas.includes(p[0]));
    if (!libres.length) { t.usadas = t.usadas.filter(q => !todas.some(p => p[0] === q)); libres = todas; }
    const [q, ...ops] = libres[azar(libres.length)], b = barajar(ops), premio = !final && CASILLAS[f.pos].tipo === 'sede' && !f.q.includes(cat);
    t.usadas.push(q); api.decir((final ? 'Pregunta final. ' : premio ? 'Por el quesito. ' : '') + q);
    paso('pregunta', t.tiempo, {cat, final, premio, q, ops:b, ok:b.indexOf(ops[0]), mia:-1, dest:[],
      lema:final ? '⭐ ¡Pregunta final de ' + f.n + '!' : premio ? '🧀 ' + f.n + ' juega por el quesito' : 'Responde ' + f.n});
  }
  function resolver(i){
    const t = G(), f = yo(), bien = i === t.ok; t.mia = i;
    if (bien && t.final) { confeti(); api.decir('¡Gana ' + f.n + '!'); return paso('fin', 0, {gana:f.n, lema:'🏆 ¡Gana ' + f.n + '!'}); }
    if (bien && t.premio) f.q.push(t.cat);
    const completo = bien && t.premio && listo(f);
    api.decir(!bien ? (i < 0 ? 'Tiempo. ' : '') + 'Era: ' + t.ops[t.ok] : completo ? '¡Correcto! ¡Ahora, al centro!' : t.premio ? '¡Quesito para ' + f.n + '!' : '¡Correcto!');
    paso('solucion', bien ? 4 : 6, {lema:!bien ? (i < 0 ? '⏱ Tiempo' : '❌ Ha fallado') + (t.final ? '. Tiene que salir del centro y volver' : '. Pasa el turno') : completo ? '✅ ¡Ya los tiene! Ahora, al centro' : t.premio ? '🧀 ¡Quesito para ' + f.n + '!' : '✅ ¡Correcto! Vuelve a tirar'});
  }
  const seguir = () => G().mia === G().ok ? turnoDe(G().id) : siguiente();

  $('tiempoQ').onchange = () => { G().tiempo = Number($('tiempoQ').value); api.publicar(); };
  $('metaQ').onchange = () => { G().meta = Number($('metaQ').value); api.publicar(); api.pintar(); };
  $('bQ').onclick = () => {
    const t = G();
    if (t.fase === 'solucion') return seguir();
    if (dentro()) { const r = t.id; if (confirm('¿Saltar el turno de ' + yo().n + '?') && G().id === r && dentro()) siguiente(); return; }
    if (!jugadores.size) return;
    const n = api.g().quesitos = {...nueva(t.tiempo, t.meta), usadas:t.usadas};
    for (const id of barajar([...jugadores.keys()])) { n.fichas[id] = {n:jugadores.get(id).nombre, pos:CENTRO, q:[], c:n.orden.length % JUGADORES_COLOR.length}; n.orden.push(id); }
    siguiente();
  };
  $('bAcabarQ').onclick = () => { if (confirm('¿Terminar el juego ya?')) paso('fin', 0, {gana:'', lema:'🏁 Juego terminado'}); };
  const dentro = () => !['espera','fin'].includes(G().fase);

  function accion(m){
    const t = G(); if (m.r !== t.r) return;
    if (t.fase === 'rival') { if (m.tipo === 'cat' && m.id !== t.id && t.fichas[m.id] && Number.isInteger(m.i) && m.i >= 0 && m.i < 6) preguntar(m.i, true); return; }
    if (m.id !== t.id) return;
    if (m.tipo === 'tirar' && t.fase === 'tirar') return tirar();
    if (!Number.isInteger(m.i) || m.i < 0) return;
    if (m.tipo === 'ir' && t.fase === 'mueve' && m.i < t.dest.length) return ir(m.i);
    if (m.tipo === 'cat' && t.fase === 'cat' && m.i < 6) return preguntar(m.i, false);
    if (m.tipo === 'resp' && t.fase === 'pregunta' && m.i < 4) return resolver(m.i);
  }
  setInterval(() => {
    const t = G(); if (api.g().modo !== 'quesitos' || !dentro()) return;
    const resta = t.hasta - Date.now(), espera = ['tirar','mueve','cat','rival','pregunta'].includes(t.fase);
    if (t.fase === 'dado' && resta > 200*PRISA) $('dadoQ').textContent = DADOS[1 + azar(6)];
    $('relojQ').hidden = !espera; $('relojQ').textContent = Math.max(0, Math.ceil(resta/1000)) + ' s';
    // Si a quien le toca se le bloquea el móvil o pierde la conexión, se para el reloj y se le espera un rato antes de pasar.
    if (espera && !jugadores.has(t.id) && Date.now() - carga > 8000) {
      if (!t.falta) { t.falta = Date.now(); t.queda = Math.max(resta, seg(15)); t.antes = t.lema; t.lema = '📵 Esperando a que vuelva ' + yo().n; api.publicar(); api.pintar(); }
      const queda = t.falta + seg(45) - Date.now(); t.hasta = Date.now() + Math.max(queda, 1000); $('relojQ').textContent = Math.max(0, Math.ceil(queda/1000)) + ' s';
      if (queda <= 0 && jugadores.size) { yo().aus = true; siguiente(); }
      return;
    }
    if (espera && t.falta && jugadores.has(t.id)) { t.falta = 0; t.lema = t.antes; t.hasta = Date.now() + t.queda; api.publicar(); return api.pintar(); }
    if (resta > 0) return;
    // Si alguien se despista, el juego sigue solo.
    if (t.fase === 'tirar') tirar();
    else if (t.fase === 'dado') elegirCasilla();
    else if (t.fase === 'mueve') ir(azar(t.dest.length));
    else if (t.fase === 'anda') {
      if (!t.camino.length) return llegar();
      yo().pos = t.camino.shift(); t.hasta = Date.now() + seg(t.camino.length ? .35 : .6); guardarYpintar();
    }
    else if (t.fase === 'cat') preguntar(azar(6), false);
    else if (t.fase === 'rival') preguntar(azar(6), true);
    else if (t.fase === 'pregunta') resolver(-1);
    else if (t.fase === 'solucion') seguir();
  }, 100);
  const guardarYpintar = () => { api.publicarPronto(); fichas(); };

  const fichas = () => { const t = G(); dibujarFichas(t.orden.map(id => ({id, ...t.fichas[id]})), dentro() ? t.id : ''); };
  function pintar(){
    const t = G(), d = dentro(), carta = t.fase === 'pregunta' || t.fase === 'solucion', sol = t.fase === 'solucion';
    $('tiempoQ').value = t.tiempo; $('metaQ').value = t.meta;
    $('tiempoQ').parentElement.hidden = $('metaQ').parentElement.hidden = d;
    $('bQ').textContent = sol ? 'Seguir ▶' : d ? 'Saltar turno' : t.fase === 'fin' ? 'Jugar otra vez' : '🎲 Empezar';
    $('bQ').disabled = !d && !jugadores.size; $('bAcabarQ').hidden = !d; if (!d) $('relojQ').hidden = true;
    $('lemaQ').textContent = t.lema && t.fase !== 'espera' ? t.lema : jugadores.size ? 'Consigue ' + t.meta + ' quesitos y acierta en el centro' : 'Escanead el QR para jugar';
    if (t.fase !== 'dado') $('dadoQ').textContent = DADOS[t.dado] || '🎲';
    $('dadoQ').classList.toggle('rueda', t.fase === 'dado');
    dibujarDestinos(t.fichas[t.id] ? yo().pos : CENTRO, t.dest, 25);
    fichas();
    $('cartaQ').hidden = !carta;
    if (carta) {
      const c = CATS[t.cat]; $('cartaQ').style.borderColor = c.c;
      const cab = crea('div', c.n + (t.final ? ' · ⭐ Final' : t.premio ? ' · 🧀 Quesito' : ''), 'cab'); cab.style.background = c.c; cab.style.color = c.t;
      const ops = crea('div', '', 'fichas');
      ops.append(...t.ops.map((o,i) => { const e = crea('div', '', 'ficha f' + i + (sol ? i === t.ok ? ' ok' : ' mal' : '') + (sol && i === t.mia ? ' mia' : '')); e.append(crea('i', FICHAS[i]), crea('span', o)); return e; }));
      $('cartaQ').replaceChildren(cab, crea('div', t.q, 'pregunta'), ops);
    }
    $('jugadoresQ').replaceChildren(...t.orden.map(id => {
      const f = t.fichas[id], li = crea('li', '', id === t.id && d ? 'turno' : ''), p = crea('i'); p.style.background = JUGADORES_COLOR[f.c];
      li.append(p, crea('span', f.n + (listo(f) ? ' ⭐' : ''))); li.insertAdjacentHTML('beforeend', quesoSVG(f.q)); return li;
    }));
  }
  return {accion, pintar, ocupado:dentro,
    vista:() => {
      const t = G(), f = t.fichas[t.id], sol = t.fase === 'solucion';
      return {fase:t.fase, r:t.r, id:t.id, n:f ? f.n : '', lema:t.lema, meta:t.meta, dado:t.fase === 'dado' ? 0 : t.dado, cat:t.cat, q:t.q, ops:t.ops, final:t.final, premio:t.premio, resta:Math.max(0, t.hasta - Date.now()),
        dest:t.dest, gente:t.orden.map(id => ({id, ...t.fichas[id]})), ...(sol ? {ok:t.ok, mia:t.mia} : {})};
    },
    bote:() => ['Por quesitos', 'Este juego no mueve dinero']};
}

/* ───────── Móvil ───────── */
function movilQuesitos(api){
  const {yo} = api;
  $('miTableroQ').innerHTML = tableroSVG();
  $('miTableroQ').onclick = e => { const d = e.target.closest('[data-i]'); if (d && t && t.fase === 'mueve' && t.id === yo.id) mandar('ir', Number(d.dataset.i)); };
  let t = null, r = '', hecho = -1, fin = 0, clave = '';
  function mandar(tipo, i = 0){
    if (hecho >= 0) return;
    hecho = i; navigator.vibrate?.(40); pintar();
    const esta = t.r, va = () => { if (t.r !== esta) return; api.enviar('accion', {tipo, r:esta, i}); setTimeout(va, 1500); };  // repite si se perdió
    va();
  }
  setInterval(() => { if (t) $('relojQMovil').textContent = '⏱ ' + Math.max(0, Math.ceil((fin - Date.now())/1000)) + ' s'; }, 250);
  const boton = (texto, color, tinta, alPulsar, clase = '') => { const b = crea('button', texto, 'opcion ' + clase); b.type = 'button'; if (color) { b.style.background = color; b.style.color = tinta; } b.disabled = hecho >= 0; b.onclick = alPulsar; return b; };
  function pintar(){
    const nueva = JSON.stringify([t.r, t.fase, hecho, t.gente, t.meta, t.lema]); if (nueva === clave) return; clave = nueva;
    const toca = t.id === yo.id, sol = t.fase === 'solucion', mios = (t.gente.find(x => x.id === yo.id) || {q:[]}).q, acciones = $('accionesQ');
    const pos = (t.gente.find(x => x.id === t.id) || {pos:CENTRO}).pos, rival = t.fase === 'rival' && !toca && t.gente.some(x => x.id === yo.id);
    $('relojQMovil').hidden = !['tirar','mueve','cat','rival','pregunta'].includes(t.fase);
    $('lemaQMovil').textContent = t.fase === 'espera' ? 'Esperando a que empiece…' : rival ? '⭐ Elegid la categoría final de ' + t.n + ': vale la primera' : !toca || sol || t.fase === 'fin' ? t.lema
      : t.fase === 'tirar' ? '🎲 ¡Te toca!' : t.fase === 'mueve' ? 'Has sacado un ' + t.dado + '. ¿Adónde vas?' : t.fase === 'cat' ? 'Estás en el centro: elige categoría'
      : t.fase === 'pregunta' ? t.final ? '⭐ ¡Acierta y ganas!' : t.premio ? '🧀 ¡Por el quesito!' : CATS[t.cat].n : t.lema;
    const carta = t.fase === 'pregunta' || sol;
    $('preguntaQMovil').hidden = !carta; $('preguntaQMovil').textContent = t.q;
    if (carta) $('preguntaQMovil').style.borderTop = '6px solid ' + CATS[t.cat].c;
    // Mientras no juegas, el tablero no se mueve de su sitio y lo demás sale debajo. A quien juega se le quita para responder a gusto.
    $('mQuesitos').classList.toggle('mira', !toca && t.fase !== 'espera');
    $('miTableroQ').hidden = t.fase === 'espera' || toca && (carta || t.fase === 'cat');
    dibujarDestinos(pos, hecho < 0 || t.fase !== 'mueve' ? t.dest : t.dest.map((d,i) => i === hecho ? d : {...d, camino:[]}), toca ? 36 : 28);
    dibujarFichas(t.gente, t.fase === 'fin' ? '' : t.id);
    acciones.className = carta ? 'fichas' : '';
    if (carta) acciones.replaceChildren(...t.ops.map((o,i) => {
      const marcada = sol ? t.mia : hecho, b = crea('button', '', 'ficha f' + i + (sol ? i === t.ok ? ' ok' : ' mal' : hecho >= 0 && i !== hecho ? ' mal' : '') + (i === marcada ? ' mia' : ''));
      b.type = 'button'; b.disabled = !toca || sol || hecho >= 0; b.append(crea('i', FICHAS[i]), crea('span', o)); b.onclick = () => mandar('resp', i); return b;
    }));
    else if (toca && t.fase === 'tirar') acciones.replaceChildren(boton('🎲 Tirar el dado', '', '', () => mandar('tirar'), 'tirar'));
    else if (toca && t.fase === 'mueve') acciones.replaceChildren(...t.dest.map((d,i) => {
      const {tipo, cat} = CASILLAS[d.p], c = CATS[cat], n = (i+1) + ' ' + flecha(pos, d.camino[0]) + ' ';
      return tipo === 'otra' ? boton(n + '🎲 Tira otra vez', '#e9ecf2', '#222', () => mandar('ir', i))
        : tipo === 'centro' ? boton(n + (mios.length >= t.meta ? '⭐ ¡Al centro, a ganar!' : '⭐ Centro: eliges categoría'), '#fff', '#222', () => mandar('ir', i))
        : boton(n + c.n + (tipo === 'sede' ? mios.includes(cat) ? ' (ya lo tienes)' : ' 🧀 QUESITO' : ''), c.c, c.t, () => mandar('ir', i), tipo === 'sede' && !mios.includes(cat) ? 'premio' : '');
    }));
    else if (rival || toca && t.fase === 'cat') acciones.replaceChildren(...CATS.map((c,i) => boton(c.n, c.c, c.t, () => mandar('cat', i))));
    else acciones.replaceChildren();
    $('genteQ').replaceChildren(...t.gente.map(({id,n,q}) => { const li = crea('li', '', id === t.id && t.fase !== 'fin' ? 'turno' : ''); li.append(crea('span', n + (id === yo.id ? ' (tú)' : ''))); li.insertAdjacentHTML('beforeend', quesoSVG(q)); return li; }));
  }
  function recibir(estado){
    if (!estado.quesitos) return;
    const antes = t; t = estado.quesitos; fin = Date.now() + t.resta;
    if (t.r !== r) { r = t.r; hecho = -1; if (t.id === yo.id && t.fase === 'tirar' && (!antes || antes.id !== yo.id)) { api.teToca(); navigator.vibrate?.([150,80,150]); } }
    pintar();
  }
  return {recibir, privado:() => {}, parar:() => {}};
}
