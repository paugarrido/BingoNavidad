'use strict';
/* Chat entre participantes. Los móviles escriben a la pantalla principal, que lo revisa y reparte la lista a todos.
   Usa crea y normal (juegos.js) y lo común de index.html. */
const REACCIONES = ['😂','👏','🔥','😱','🤡','💩','🐢','🎉'];
const soloEmoji = x => x.length <= 12 && /^(\p{Extended_Pictographic}|\p{Emoji_Modifier}|\uFE0F|\u200D)+$/u.test(x);
const colorDe = id => `hsl(${[...id].reduce((s,c) => (s*31 + c.charCodeAt(0)) % 360, 7)} 85% 72%)`;

/* ───────── Pantalla ───────── */
function hostChat(api){
  const clave = 'bingo-chat-' + api.g().sala, ultimo = {};
  let lista = leer(clave); if (!Array.isArray(lista)) lista = [];
  const repartir = () => api.enviar('charla', {l:lista});
  // En pinta y adivina no se puede chivar la palabra.
  function chivatazo(x){
    const g = api.g(), p = g.pinta; if (g.modo !== 'pinta' || !p || p.fase !== 'dibuja') return false;
    const b = normal(p.palabra); return b.length < 5 ? x.split(/\s+/).some(y => normal(y) === b) : normal(x).includes(b);
  }
  function mensaje(m){
    if (api.g().chat === false || typeof m.x !== 'string' || typeof m.k !== 'string' || lista.some(y => y.k === m.k)) return;
    let x = m.x.trim().slice(0,120); if (!x || Date.now() - (ultimo[m.id] || 0) < 250) return;
    ultimo[m.id] = Date.now(); if (chivatazo(x)) x = '🤫 (casi se le escapa la palabra)';
    const y = {k:m.k.slice(0,12), id:m.id, n:String(m.nombre).slice(0,20), x};
    lista = [...lista, y].slice(-30); guardar(clave, lista); repartir(); ensenar(y);
  }
  function ensenar({id, n, x}){
    if (soloEmoji(x)) {
      const e = crea('div', '', 'vuela'); e.append(crea('b', x), crea('small', n)); e.style.left = 5 + azar(85) + '%'; e.style.setProperty('--lado', azar(160)-80 + 'px');
      document.body.append(e); setTimeout(() => e.remove(), 4200); return;
    }
    const e = crea('div', '', 'bocadillo'), b = crea('b', n + ': '); b.style.color = colorDe(id); e.append(b, crea('span', x));
    $('bocadillos').append(e); while ($('bocadillos').children.length > 4) $('bocadillos').firstChild.remove();
    setTimeout(() => e.remove(), 8000);
  }
  $('verChat').checked = api.g().chat !== false;
  $('verChat').onchange = () => { api.g().chat = $('verChat').checked; if (!$('verChat').checked) $('bocadillos').replaceChildren(); api.publicar(); };
  return {mensaje, repartir};
}

/* ───────── Móvil ───────── */
function movilChat(api){
  const {yo} = api, caja = $('chat'), campo = $('chatTexto');
  let lista = null, sinLeer = 0, activo = false, ultimo = 0, avisoTimer;
  const abierto = () => !caja.hidden;
  function abrir(si){ caja.hidden = !si; $('bChat').setAttribute('aria-expanded', si); if (si) { sinLeer = 0; $('chatAviso').hidden = true; } else campo.blur(); contador(); }
  function contador(){ $('chatNum').hidden = !sinLeer; $('chatNum').textContent = sinLeer > 9 ? '9+' : sinLeer; $('bChat').hidden = !activo; }
  function mandar(x){
    if (!x || Date.now() - ultimo < 300) return false;
    ultimo = Date.now(); api.enviar('chat', {k:codigo(8), x}); return true;
  }
  $('bChat').onclick = () => abrir(!abierto());
  $('chatCerrar').onclick = () => abrir(false);
  $('chatCaras').append(...REACCIONES.map(x => { const b = crea('button', x); b.type = 'button'; b.onclick = () => mandar(x); return b; }));
  caja.querySelector('form').onsubmit = e => { e.preventDefault(); if (mandar(campo.value.trim())) campo.value = ''; };
  function recibir(m){
    if (!Array.isArray(m.l)) return;
    const l = m.l.filter(y => y && typeof y.x === 'string' && typeof y.n === 'string' && typeof y.id === 'string').slice(-30);
    const nuevos = lista ? l.filter(y => y.id !== yo.id && !lista.some(z => z.k === y.k)) : []; lista = l;
    // Lo más nuevo arriba, junto a donde se escribe: así el teclado no lo tapa.
    $('chatLista').replaceChildren(...[...l].reverse().map(y => { const li = crea('li', '', y.id === yo.id ? 'mio' : ''), b = crea('b', y.id === yo.id ? 'Tú' : y.n); b.style.color = colorDe(y.id); li.append(b, crea('span', y.x)); return li; }));
    if (!nuevos.length || abierto() || !activo) return;
    sinLeer += nuevos.length; contador();
    const y = nuevos[nuevos.length-1]; $('chatAviso').textContent = y.n + ': ' + y.x; $('chatAviso').hidden = false;
    clearTimeout(avisoTimer); avisoTimer = setTimeout(() => { $('chatAviso').hidden = true; }, 3500);
  }
  return {recibir, activar:si => { if (si === activo) return; activo = si; if (!si) abrir(false); contador(); }, cerrar:() => { if (abierto()) abrir(false); }};
}
