const $ = (id) => document.getElementById(id);
const escena = $('escena'), sobre = $('sobre'), carta = $('carta'), sello = $('sello');
const disco = $('disco'), cancion = $('cancion'), aviso = $('aviso');
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Luces navideñas */
const colores = ['#ff4d5e', '#ffd25a', '#4ee08a', '#5ab8ff'];
for (let i = 0; i < 18; i++) {
  const luz = document.createElement('i');
  luz.style.setProperty('--c', colores[i % 4]);
  luz.style.animationDelay = `${(i % 4) * 0.4}s`;
  $('luces').appendChild(luz);
}

/* Abrir y cerrar la carta */
function chispas() {
  if (reducido) return;
  const r = sello.getBoundingClientRect();
  for (let i = 0; i < 26; i++) {
    const c = document.createElement('span');
    c.className = 'chispa';
    c.textContent = ['✦', '❄', '★'][i % 3];
    c.style.left = `${r.left + r.width / 2}px`;
    c.style.top = `${r.top + r.height / 2}px`;
    c.style.setProperty('--x', `${(Math.random() - 0.5) * 360}px`);
    c.style.setProperty('--y', `${(Math.random() - 0.6) * 360}px`);
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1300);
  }
}

sello.addEventListener('click', () => {
  chispas();
  sobre.classList.add('abriendo');
  setTimeout(() => escena.classList.add('fuera'), 2300);
  setTimeout(() => {
    escena.hidden = true;
    carta.hidden = false;
    scrollTo(0, 0);
  }, 3000);
});

$('cerrar').addEventListener('click', () => {
  carta.hidden = true;
  escena.hidden = false;
  sobre.classList.remove('abriendo');
  escena.classList.remove('fuera');
  scrollTo(0, 0);
});

/* Disco de música: apagado por defecto */
function estado(sonando) {
  disco.classList.toggle('sonando', sonando);
  disco.setAttribute('aria-pressed', sonando);
  disco.setAttribute('aria-label', sonando ? 'Detener música' : 'Reproducir música');
}
disco.addEventListener('click', () => {
  if (!cancion.paused) return cancion.pause();
  aviso.textContent = '';
  cancion.play().catch(() => {
    aviso.textContent = 'No se pudo reproducir. Revisa que musica.mp3 esté junto a index.html.';
    setTimeout(() => (aviso.textContent = ''), 5000);
  });
});
cancion.addEventListener('playing', () => estado(true));
cancion.addEventListener('pause', () => estado(false));

/* Nieve */
const lienzo = $('nieve'), ctx = lienzo.getContext('2d');
let copos = [];
function ajustar() {
  lienzo.width = innerWidth;
  lienzo.height = innerHeight;
  copos = Array.from({ length: Math.min(130, innerWidth / 8) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2.5 + 0.8,
    v: Math.random() * 0.8 + 0.3,
  }));
}
function nevar() {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  for (const c of copos) {
    c.y += c.v;
    c.x += Math.sin(c.y / 40) * 0.4;
    if (c.y > lienzo.height) c.y = -5;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(nevar);
}
addEventListener('resize', ajustar);
ajustar();
if (!reducido) nevar();
