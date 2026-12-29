import { cargarMano, buscarMano } from './mano.js';
import { crearGesto, separacion } from './gesto.js';
import * as juego from './juego.js';

const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const menu = document.getElementById('menu');
const aviso = document.getElementById('aviso');
const video = document.createElement('video');
video.muted = true;
video.playsInline = true;

async function prenderCamara() {
  video.srcObject = await navigator.mediaDevices.getUserMedia({
    audio: false,
        video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 }, facingMode: 'user' }
  });
  await video.play();
}

function medidasVideo() {
  const escala = Math.max(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
  const ancho = video.videoWidth * escala, alto = video.videoHeight * escala;
  return { x: (canvas.width - ancho) / 2, y: (canvas.height - alto) / 2, ancho, alto };
}

function dibujarVideo() {
  const m = medidasVideo();
  ctx.save();
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1); 
  ctx.drawImage(video, m.x, m.y, m.ancho, m.alto);
  ctx.restore();
  
}

function aPantalla(punto) {
  const m = medidasVideo();
  return { x: canvas.width - (m.x + punto.x * m.ancho), y: m.y + punto.y * m.alto };
}

let mano = null, ultimoCuadro = -1;
function mirarMano() {
  if (video.currentTime === ultimoCuadro) return; // la cámara todavía no trajo una imagen nueva
  ultimoCuadro = video.currentTime;
  mano = buscarMano(video);
  atenderGesto();
}

const gesto = crearGesto();
let sep = null, ultimoEvento = '';
function atenderGesto() {
  let punto = null;
  sep = null;
  if (mano) {
    sep = separacion(mano);
    const a = aPantalla(mano.puntos[4]), b = aPantalla(mano.puntos[8]);
    punto = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }
  const evento = gesto.actualizar(sep, punto, performance.now());
    if (!evento) return;
  ultimoEvento = evento.tipo;
  juego[evento.tipo](evento.punto); // llama a juego.agarrar, juego.mover o juego.soltar
}

function dibujarMedidor() {
  ctx.fillStyle = 'white';
  ctx.font = '32px system-ui';
  ctx.fillText(sep === null ? 'No veo tu mano' : `${sep.toFixed(2)} ${ultimoEvento}`, 30, 50);
}

function dibujarMano() {
  if (!mano) return;
  mano.puntos.forEach((punto, i) => {
    const p = aPantalla(punto);
    ctx.fillStyle = i === 4 || i === 8 ? '#ff5a3d' : 'white';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
    ctx.fill();
  });
}

// ---- Mouse ----
function puntoDelMouse(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
}
function activarMouse() {
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    juego.agarrar(puntoDelMouse(e));
  });
  canvas.addEventListener('pointermove', e => juego.mover(puntoDelMouse(e)));
  canvas.addEventListener('pointerup', e => juego.soltar(puntoDelMouse(e)));
}

let conCamara = false, antes = 0;
function bucle(ahora) {
  if (conCamara) {
    mirarMano();
    dibujarVideo();
  } else {
    ctx.fillStyle = '#2b2d5b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  juego.actualizar(ahora - antes);
  antes = ahora;
  juego.dibujar(ctx);
  if (conCamara) { dibujarMano(); dibujarMedidor(); }
  requestAnimationFrame(bucle);
}

function arrancar() {
  menu.hidden = true;
  juego.empezar();
  antes = performance.now();
  requestAnimationFrame(bucle);
}

document.getElementById('conMouse').addEventListener('click', () => {
  activarMouse();
  arrancar();
});

document.getElementById('conCamara').addEventListener('click', async () => {
  aviso.textContent = 'Preparando la cámara…';
  try {
    await prenderCamara();
    
    aviso.textContent = 'Cargando el detector de mano…';
    await cargarMano();
    conCamara = true;
    arrancar();
  } catch (error) {
    console.error(error);
    aviso.textContent = `No pude arrancar: ${error.name}`;
  }
});