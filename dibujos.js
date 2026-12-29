// Los personajes del juego. Los dos se dibujan alrededor del punto (0, 0),
// así que para cambiarlos solo tenés que mover números.
const TINTA = '#2a2130';

function forma(ctx, color, trazar, borde = 2.5) {
  ctx.beginPath();
  trazar();
  ctx.fillStyle = color;
  ctx.fill();
  if (borde) {
    ctx.lineWidth = borde;
    ctx.strokeStyle = TINTA;
    ctx.stroke();
  }
}

// Un benteveo: pecho amarillo, alas marrones y antifaz negro. Mira a la derecha.
export function dibujarPajaro(ctx, p, angulo = 0) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(angulo);
  ctx.lineJoin = 'round';

  // cola
  forma(ctx, '#7a5230', () => {
    ctx.moveTo(-16, 0); ctx.lineTo(-44, 2); ctx.lineTo(-42, 13); ctx.lineTo(-14, 11); ctx.closePath();
  });
  // cuerpo y pecho
  forma(ctx, '#ffd23f', () => ctx.ellipse(-2, 5, 24, 17, 0.1, 0, Math.PI * 2));
  // cabeza
  forma(ctx, '#fff8e7', () => ctx.arc(12, -9, 14, 0, Math.PI * 2));
  // antifaz y corona
  ctx.save();
  ctx.beginPath();
  ctx.arc(12, -9, 13, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = TINTA;
  ctx.fillRect(-4, -12, 34, 7);
  ctx.fillRect(-4, -26, 34, 8);
  ctx.restore();
  // pico largo
  forma(ctx, '#4a4453', () => {
    ctx.moveTo(24, -13); ctx.lineTo(43, -6); ctx.lineTo(24, -3); ctx.closePath();
  });
  // ojo
  forma(ctx, 'white', () => ctx.arc(17, -9, 3.6, 0, Math.PI * 2), 0);
  forma(ctx, TINTA, () => ctx.arc(18, -9, 2, 0, Math.PI * 2), 0);
  // ala
  forma(ctx, '#9c6b3f', () => {
    ctx.moveTo(4, 1); ctx.quadraticCurveTo(-14, -9, -32, 3); ctx.quadraticCurveTo(-12, 19, 4, 1);
  });
  ctx.restore();
}

// Un chancho overo con gorro de dormir. Mira a la izquierda.
export function dibujarChancho(ctx, p, angulo = 0) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(angulo);
  ctx.lineJoin = 'round';

  // patas
  for (const x of [-13, 9]) forma(ctx, '#c98d78', () => ctx.rect(x, 15, 8, 11));
  // cola enrulada
  ctx.beginPath();
  ctx.arc(28, -1, 4.5, 0.5, 5.5);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#c98d78';
  ctx.stroke();
  // cuerpo
  const cuerpo = () => ctx.ellipse(0, 3, 26, 19, 0, 0, Math.PI * 2);
  forma(ctx, '#f3cdb8', cuerpo);
  // manchas, recortadas para que no se salgan del cuerpo
  ctx.save();
  ctx.beginPath();
  cuerpo();
  ctx.clip();
  forma(ctx, '#5b4a57', () => ctx.ellipse(15, -4, 9, 11, 0.4, 0, Math.PI * 2), 0);
  forma(ctx, '#5b4a57', () => ctx.ellipse(1, 18, 9, 6, 0, 0, Math.PI * 2), 0);
  ctx.restore();
  forma(ctx, 'transparent', cuerpo);
  // oreja caída
  forma(ctx, '#c98d78', () => { ctx.moveTo(1, -13); ctx.lineTo(13, -6); ctx.lineTo(3, 3); ctx.closePath(); });
  // hocico
  forma(ctx, '#e0a08a', () => ctx.ellipse(-22, 6, 7, 8, 0, 0, Math.PI * 2));
  forma(ctx, TINTA, () => { ctx.arc(-24, 4, 1.5, 0, 7); ctx.arc(-24, 9, 1.5, 0, 7); }, 0);
  // ojo dormido
  ctx.beginPath();
  ctx.arc(-9, -3, 4, 0.2, Math.PI - 0.2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = TINTA;
  ctx.stroke();
  // gorro y pompón
  forma(ctx, '#3f6fb5', () => {
    ctx.moveTo(-17, -12); ctx.quadraticCurveTo(-8, -38, 22, -27); ctx.quadraticCurveTo(6, -24, 4, -15); ctx.closePath();
  });
  forma(ctx, '#fff8e7', () => ctx.arc(23, -25, 5, 0, Math.PI * 2));
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-17, -11); ctx.lineTo(4, -14);
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#fff8e7';
  ctx.stroke();
  ctx.restore();
}
