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
    video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' }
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
  ctx.filter = 'grayscale(100%)';
}

function bucle() {
  dibujarVideo();
  requestAnimationFrame(bucle);
}

document.getElementById('conCamara').addEventListener('click', async () => {
  aviso.textContent = 'Preparando la cámara…';
  try {
    await prenderCamara();
    menu.hidden = true;
    requestAnimationFrame(bucle);
  } catch (error) {
    console.error(error);
    aviso.textContent = `No pude arrancar: ${error.name}`;
  }
});