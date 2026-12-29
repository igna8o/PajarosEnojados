import { dibujarPajaro, dibujarChancho } from './dibujos.js';
const { Engine, Bodies, Body, Composite } = Matter;

const PISO = 650, HONDA = { x: 300, y: 440 };
const ESTIRE_MAX = 170, FUERZA = 0.15, RADIO = 24, PASO = 1000 / 120;

let motor, fase = 'lista', pajaro = { ...HONDA }, enVuelo = null, tiempoVuelo = 0, resto = 0;
export function empezar() {
  motor = Engine.create();
  Composite.add(motor.world, Bodies.rectangle(640, PISO + 100, 6000, 200, { isStatic: true }));
}

// ---- Las acciones: las usan igual el mouse y la mano ----
export function agarrar(p) {
  if (fase !== 'lista' || Math.hypot(p.x - HONDA.x, p.y - HONDA.y) > 110) return;
  fase = 'estirando';
  mover(p);
}

export function mover(p) {
  if (fase !== 'estirando') return;
  const dx = p.x - HONDA.x, dy = p.y - HONDA.y;
  const recorte = Math.min(1, ESTIRE_MAX / (Math.hypot(dx, dy) || 1));
  pajaro = { x: HONDA.x + dx * recorte, y: HONDA.y + dy * recorte };
}


export function soltar(p) {
  if (fase !== 'estirando') return;
  mover(p);
  if (Math.hypot(pajaro.x - HONDA.x, pajaro.y - HONDA.y) < 30) return cancelar();
  const tiro = { x: (HONDA.x - pajaro.x) * FUERZA, y: (HONDA.y - pajaro.y) * FUERZA };
  enVuelo = Bodies.circle(pajaro.x, pajaro.y, RADIO, { density: 0.004, restitution: 0.3, friction: 0.6 });
  Composite.add(motor.world, enVuelo);
  Body.setVelocity(enVuelo, tiro);
  fase = 'volando';
  tiempoVuelo = 0;
}

export function cancelar() {
  if (fase !== 'estirando') return;
  pajaro = { ...HONDA };
  fase = 'lista';
}

export function actualizar(ms) {
  resto += Math.min(ms, 50);
  while (resto >= PASO) { Engine.update(motor, PASO); resto -= PASO; }
  if (fase === 'volando') {
    tiempoVuelo += ms;
    if (tiempoVuelo > 4000) terminarVuelo();
  }
}

function terminarVuelo() {
  Composite.remove(motor.world, enVuelo);
  enVuelo = null;
  pajaro = { ...HONDA };
  fase = 'lista';
}

export function dibujar(ctx) {
  ctx.fillStyle = '#4b3f72';
  ctx.fillRect(0, PISO, 1280, 720 - PISO);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(HONDA.x - 6, HONDA.y, 12, PISO - HONDA.y);
  if (enVuelo) return dibujarPajaro(ctx, enVuelo.position, enVuelo.angle);
  ctx.strokeStyle = '#ff5a3d';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(HONDA.x, HONDA.y);
  ctx.lineTo(pajaro.x, pajaro.y);
  ctx.stroke();
  dibujarPajaro(ctx, pajaro);
}