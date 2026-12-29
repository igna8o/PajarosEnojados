const UMBRAL = 0.5;

function distancia(p1, p2) {
    return Math.hypot(p1.x - p2.x, p1.y - p2.y, p1.z - p2.z);
}

export function separacion(mano) {
    const m = mano.mundo;
    return distancia(m[4], m[8]) / distancia(m[0], m[9]);
}

export function crearGesto() {
    let agarrando = false;
    return{
        actualizar(sep,punto) {
            if (sep == null) return null;
            const juntas = sep < UMBRAL;
            if (juntas && !agarrando) {
                agarrando = true;
                return { tipo: 'agarrar', punto };
            }  else if (!juntas && agarrando) {
                agarrando = false;
                return { tipo: 'soltar', punto };
            }
            return agarrando ? { tipo: 'mover', punto } : null;
    
    }
    };
}