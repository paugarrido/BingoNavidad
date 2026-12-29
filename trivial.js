'use strict';
/* Preguntas rápidas: todos contra todos y por puntos (el trivial de tablero está en quesitos.js). Las preguntas están en preguntas.js, que solo carga la pantalla
   principal; a los móviles la respuesta correcta les llega cuando se acaba el tiempo. */
new URLSearchParams(location.search).has('sala') || document.write('<script src="preguntas.js?v=3"><\/script>');
JUEGOS.trivial = '⚡ Preguntas rápidas';
const FICHAS = ['▲','◆','●','■'];
// Una respuesta, igual en pantalla y móviles. ok = la correcta (-1 si aún no se sabe), mia = la pulsada, quien = de quién es.
function fichaRespuesta(tag, texto, i, ok, mia, quien){
  const sol = ok >= 0, bien = i === ok, pulsada = i === mia;
  const e = crea(tag, '', 'ficha f' + i + (sol ? ' sol' + (bien ? ' ok' : pulsada ? ' fallo' : ' mal') : mia >= 0 && !pulsada ? ' mal' : '') + (pulsada ? ' mia' : ''));
  e.append(crea('i', sol && bien ? '✔\uFE0E' : sol && pulsada ? '✖\uFE0E' : FICHAS[i]), crea('span', texto));
  const sello = pulsada ? (sol ? bien ? '✅ ' : '❌ ' : '👉 ') + quien : sol && bien ? 'CORRECTA' : '';
  if (sello) e.append(crea('em', sello, 'sello'));
  return e;
}
const lineaPuntos = (n, x) => { const li = crea('li'); li.append(crea('span', n), crea('b', x)); return li; };
const porPuntos = puntos => Object.entries(puntos).sort((a,b) => b[1][1]-a[1][1]);
const primeros = puntos => { const o = porPuntos(puntos); return o.length && o[0][1][1] > 0 ? o.filter(x => x[1][1] === o[0][1][1]).map(x => x[1][0]) : []; };
const lemaFin = puntos => { const m = primeros(puntos); return !m.length ? '🏁 Fin del juego, sin aciertos' : '🏆 ' + (m.length > 1 ? 'Ganan ' : 'Gana ') + nombres(m); };
function leerBanco(){
  const malas = [];   // líneas de preguntas.js mal escritas: se saltan y se avisa
  const lista = texto => texto.split('\n').filter(l => l.trim()).map(l => l.split('|').map(x => x.trim())).filter(l => l.length === 5 && l.every(Boolean) && new Set(l).size === 5 || !malas.push(l[0]));
  const banco = Object.fromEntries(Object.entries(PREGUNTAS).map(([c,t]) => [c, lista(t)]).filter(x => x[1].length));
  const temas = Object.fromEntries(Object.entries(PREGUNTAS_TEMA).map(([id,[c,t]]) => [id, [c, lista(t)]]));
  return {malas, banco, temas};
}

/* ───────── TRIVIAL: pantalla ───────── */
function hostTrivial(api){
  const {jugadores} = api, G = () => api.g().trivial, PAUSA = window.TRIVIAL_PAUSA || 8000, carga = Date.now();
  const nueva = (seg = 20, total = 10) => ({fase:'espera', seg, total, num:0, r:'', cat:'', q:'', ops:[], ok:-1, hasta:0, resp:{}, puntos:{}, bolsa:[], usadas:[]});
  api.g().trivial ||= nueva();
  const {malas, banco, temas} = leerBanco();

  function elegir(){   // va pasando por todas las categorías y no repite pregunta hasta gastar la categoría
    const t = G(), cats = {...banco}, tema = temas[temaPuesto];
    if (tema && tema[1].length) cats[tema[0]] = tema[1];
    t.bolsa = t.bolsa.filter(c => cats[c]);
    if (!t.bolsa.length) t.bolsa = barajar(Object.keys(cats));
    t.cat = t.bolsa.pop();
    let libres = cats[t.cat].filter(p => !t.usadas.includes(p[0]));
    if (!libres.length) { libres = cats[t.cat]; t.usadas = t.usadas.filter(q => !libres.some(p => p[0] === q)); }
    const [q, ...ops] = libres[azar(libres.length)];
    t.usadas.push(q); t.q = q; t.ops = barajar(ops); t.ok = t.ops.indexOf(ops[0]);
  }
  function siguiente(){
    const t = G();
    if (t.num >= t.total) return terminar();
    t.num++; t.fase = 'pregunta'; t.r = codigo(6); t.resp = {}; elegir();
    t.hasta = Date.now() + t.seg*1000;
    api.decir(t.q); api.publicar(); api.pintar();
  }
  function resolver(){
    const t = G(); if (t.fase !== 'pregunta') return;
    for (const x of Object.values(t.resp)) x[1] = x[0] === t.ok ? x[1] : 0;
    for (const [id,x] of Object.entries(t.resp)) t.puntos[id][1] += x[1];
    t.fase = 'solucion'; t.hasta = Date.now() + PAUSA;
    api.decir('Era: ' + t.ops[t.ok]); api.publicar(); api.pintar();
  }
  function terminar(){
    const t = G(), m = primeros(t.puntos); t.fase = 'fin';
    if (m.length) { confeti(); api.decir((m.length > 1 ? 'Ganan ' : 'Gana ') + nombres(m)); }
    api.publicar(); api.pintar();
  }
  $('segTrivial').onchange = () => { G().seg = Number($('segTrivial').value); api.publicar(); };
  $('numTrivial').onchange = () => { G().total = Number($('numTrivial').value); api.publicar(); };
  $('bTrivial').onclick = () => {
    const t = G();
    if (t.fase === 'pregunta') return resolver();
    if (t.fase === 'solucion') return siguiente();
    if (!jugadores.size) return;
    const n = api.g().trivial = {...nueva(t.seg, t.total), usadas:t.usadas};
    for (const [id,j] of jugadores) n.puntos[id] = [j.nombre, 0];
    siguiente();
  };
  $('bAcabarTrivial').onclick = () => { if (confirm('¿Terminar el juego ya?')) terminar(); };

  function accion(m){
    const t = G(), resta = t.hasta - Date.now();
    if (m.tipo !== 'resp' || t.fase !== 'pregunta' || m.r !== t.r || t.resp[m.id] || !Number.isInteger(m.i) || m.i < 0 || m.i > 3) return;
    t.puntos[m.id] ||= [String(m.nombre).slice(0,20), 0];   // quien llega tarde también juega
    t.resp[m.id] = [m.i, 50 + Math.round(50*Math.max(0, Math.min(1, resta/(t.seg*1000))))];   // de 50 a 100, según lo rápido que sea
    api.publicarPronto(); api.pintar();
  }
  // Si ya han respondido todos no se espera al reloj. Recién cargada la página aún no se sabe quién juega: los móviles saludan cada 5 s.
  const todos = t => Date.now() - carga > 7000 && jugadores.size > 0 && [...jugadores.keys()].every(id => t.resp[id]);
  setInterval(() => {
    const t = G(); if (api.g().modo !== 'trivial' || !['pregunta','solucion'].includes(t.fase)) return;
    const resta = t.hasta - Date.now();
    if (resta <= 0 || t.fase === 'pregunta' && todos(t)) return t.fase === 'pregunta' ? resolver() : siguiente();
    reloj(t, resta);
  }, 200);
  function reloj(t, resta = Math.max(0, t.hasta - Date.now())){
    const s = Math.ceil(resta/1000);
    $('relojTrivial').textContent = s + ' s';
    $('bTrivial').textContent = t.fase === 'pregunta' ? 'Ver respuesta' : t.fase === 'solucion' ? (t.num >= t.total ? 'Ver ganador' : 'Siguiente') + ' ▶ (' + s + ')' : t.fase === 'fin' ? 'Jugar otra vez' : '🧠 Empezar';
  }

  function pintar(){
    const t = G(), dentro = t.fase === 'pregunta' || t.fase === 'solucion', sol = t.fase === 'solucion';
    $('segTrivial').value = t.seg; $('numTrivial').value = t.total;
    $('segTrivial').parentElement.hidden = $('numTrivial').parentElement.hidden = dentro;
    $('bTrivial').disabled = !dentro && !jugadores.size; $('bAcabarTrivial').hidden = !dentro; $('relojTrivial').hidden = t.fase !== 'pregunta';
    reloj(t);
    $('lemaTrivial').textContent = dentro ? t.cat + ' · ' + t.num + ' de ' + t.total : t.fase === 'fin' ? lemaFin(t.puntos)
      : malas.length ? '⚠️ Revisa en preguntas.js: ' + malas.slice(0,3).join(' · ') : jugadores.size ? 'Responded en el móvil: cuanto más rápido, más puntos' : 'Escanead el QR para jugar';
    $('preguntaTrivial').hidden = $('opsTrivial').hidden = !dentro;
    $('preguntaTrivial').textContent = t.q;
    $('opsTrivial').replaceChildren(...t.ops.map((o,i) => {
      const d = fichaRespuesta('div', o, i, sol ? t.ok : -1, -1, ''), quienes = Object.entries(t.resp).filter(x => x[1][0] === i).map(x => t.puntos[x[0]][0]);
      if (sol && quienes.length) d.append(crea('small', nombres(quienes)));
      return d;
    }));
    $('puntosTrivial').replaceChildren(...porPuntos(t.puntos).map(([id,[n,x]]) => {
      const r = dentro && t.resp[id], li = lineaPuntos((r ? sol ? r[1] ? '✅ ' : '❌ ' : '✋ ' : '') + n, x + (sol && r && r[1] ? ' (+' + r[1] + ')' : ''));
      return li;
    }));
  }
  return {accion, pintar, ocupado:() => ['pregunta','solucion'].includes(G().fase),
    vista:() => {
      const t = G(), v = {fase:t.fase, r:t.r, num:t.num, total:t.total, cat:t.cat, q:t.q, ops:t.ops, puntos:t.puntos, han:Object.keys(t.resp), resta:Math.max(0, t.hasta - Date.now())};
      return t.fase === 'solucion' ? {...v, ok:t.ok, resp:t.resp} : v;
    },
    bote:() => ['Por puntos', 'Este juego no mueve dinero']};
}

/* ───────── TRIVIAL: móvil ───────── */
function movilTrivial(api){
  const {yo} = api;
  let t = null, r = '', mia = -1, fin = 0, clave = '';
  function responder(i){
    if (!t || t.fase !== 'pregunta' || mia >= 0 || t.han.includes(yo.id)) return;
    mia = i; navigator.vibrate?.(40); pintar();
    const esta = r, ir = () => { if (r !== esta || t.fase !== 'pregunta' || t.han.includes(yo.id)) return; api.enviar('accion', {tipo:'resp', r, i}); setTimeout(ir, 1500); };  // repite si se perdió
    ir();
  }
  setInterval(() => { if (t && t.fase === 'pregunta') $('relojTriMovil').textContent = '⏱ ' + Math.max(0, Math.ceil((fin - Date.now())/1000)) + ' s'; }, 250);
  function pintar(){
    const jugando = t.fase === 'pregunta', sol = t.fase === 'solucion', suya = sol && t.resp[yo.id], hecho = mia >= 0 || t.han.includes(yo.id);
    const marcada = suya ? suya[0] : mia;
    // Solo se rehace si cambia algo, para no estorbar los toques.
    const nueva = JSON.stringify([t.fase, r, marcada, hecho, t.puntos]); if (nueva === clave) return; clave = nueva;
    $('relojTriMovil').hidden = !jugando;
    $('lemaTriMovil').textContent = jugando ? hecho ? '✋ Respondido. A ver los demás…' : t.cat + ' · ' + t.num + ' de ' + t.total
      : sol ? suya ? suya[1] ? '✅ ¡Correcto! +' + suya[1] : '❌ ¡Has fallado!' : '⏱ No has respondido' : t.fase === 'fin' ? lemaFin(t.puntos) : 'Esperando a que empiece…';
    $('preguntaTriMovil').hidden = $('opsTriMovil').hidden = !(jugando || sol);
    $('preguntaTriMovil').textContent = t.q;
    $('opsTriMovil').replaceChildren(...t.ops.map((o,i) => {
      const b = fichaRespuesta('button', o, i, sol ? t.ok : -1, marcada, 'Tu respuesta');
      b.type = 'button'; b.disabled = sol || hecho; b.onclick = () => responder(i); return b;
    }));
    $('puntosTriMovil').hidden = jugando;
    $('puntosTriMovil').replaceChildren(...porPuntos(t.puntos).map(([id,[n,x]]) => lineaPuntos(n + (id === yo.id ? ' (tú)' : ''), x)));
  }
  function recibir(estado){
    if (!estado.trivial) return;
    t = estado.trivial; fin = Date.now() + t.resta;
    if (t.r !== r) { r = t.r; mia = -1; }
    pintar();
  }
  return {recibir, privado:() => {}, parar:() => {}};
}
