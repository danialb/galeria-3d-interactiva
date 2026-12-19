import type { Punto, Rectangulo } from './geometria.ts';

/**
 * Colisiones del visitante (un círculo en el suelo) contra rectángulos
 * (paredes, tabique y muebles). Sin motor de física (decisión G2).
 */

/** Punto del rectángulo más cercano a `p`. */
function puntoMasCercano(p: Punto, r: Rectangulo): Punto {
  return {
    x: Math.min(Math.max(p.x, r.minX), r.maxX),
    z: Math.min(Math.max(p.z, r.minZ), r.maxZ),
  };
}

/** ¿El círculo de centro `p` y radio `radio` se mete en el rectángulo? */
export function chocaConRectangulo(
  p: Punto,
  radio: number,
  r: Rectangulo,
): boolean {
  const cerca = puntoMasCercano(p, r);
  return Math.hypot(p.x - cerca.x, p.z - cerca.z) < radio;
}

/**
 * Saca el círculo de un rectángulo empujándolo lo justo hacia fuera. Si el
 * centro está fuera, lo empuja en la dirección del punto más cercano (así se
 * desliza a lo largo de la pared); si está dentro, por el lado más próximo.
 */
function sacarDeRectangulo(p: Punto, radio: number, r: Rectangulo): Punto {
  const cerca = puntoMasCercano(p, r);
  const dx = p.x - cerca.x;
  const dz = p.z - cerca.z;
  const dist = Math.hypot(dx, dz);
  if (dist >= radio) {
    return p;
  }
  if (dist > 0) {
    const empuje = (radio - dist) / dist;
    return { x: p.x + dx * empuje, z: p.z + dz * empuje };
  }
  // El centro está dentro del rectángulo: salir por el lado más cercano.
  const salidas: readonly Punto[] = [
    { x: r.minX - radio, z: p.z },
    { x: r.maxX + radio, z: p.z },
    { x: p.x, z: r.minZ - radio },
    { x: p.x, z: r.maxZ + radio },
  ];
  let mejor = p;
  let menor = Number.POSITIVE_INFINITY;
  for (const salida of salidas) {
    const d = Math.abs(salida.x - p.x) + Math.abs(salida.z - p.z);
    if (d < menor) {
      menor = d;
      mejor = salida;
    }
  }
  return mejor;
}

/** Corrige una posición para que no se meta en ningún obstáculo. */
export function resolverColisiones(
  p: Punto,
  radio: number,
  obstaculos: readonly Rectangulo[],
): Punto {
  let actual = p;
  // Varias pasadas por si al salir de uno se mete en otro (esquinas).
  for (let pasada = 0; pasada < 4; pasada++) {
    let movido = false;
    for (const r of obstaculos) {
      const corregido = sacarDeRectangulo(actual, radio, r);
      if (corregido !== actual) {
        actual = corregido;
        movido = true;
      }
    }
    if (!movido) {
      break;
    }
  }
  return actual;
}

/**
 * Mueve el círculo desde `desde` sumando `desplazamiento`, sin atravesar
 * obstáculos. Divide los pasos largos (un fotograma lento) en trozos de
 * medio radio, para que no «haga túnel» a través de una pared fina.
 */
export function moverConColisiones(
  desde: Punto,
  desplazamiento: Punto,
  radio: number,
  obstaculos: readonly Rectangulo[],
): Punto {
  const largo = Math.hypot(desplazamiento.x, desplazamiento.z);
  const trozos = Math.max(1, Math.ceil(largo / (radio / 2)));
  let actual = desde;
  for (let i = 0; i < trozos; i++) {
    actual = resolverColisiones(
      {
        x: actual.x + desplazamiento.x / trozos,
        z: actual.z + desplazamiento.z / trozos,
      },
      radio,
      obstaculos,
    );
  }
  return actual;
}
