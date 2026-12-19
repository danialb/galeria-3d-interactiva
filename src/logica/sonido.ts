/**
 * Sonidos generados por código (decisión G30): no se descarga nada. Estas
 * funciones puras calculan las muestras (valores entre -1 y 1) que luego
 * `sonido/Sonido.tsx` mete en búferes de Web Audio.
 */

/** Frecuencia más cercana que da un número entero de ondas en `duracion`: el bucle no chasquea. */
export function frecuenciaEnBucle(
  frecuencia: number,
  duracion: number,
): number {
  return Math.max(1, Math.round(frecuencia * duracion)) / duracion;
}

/** Generador pseudoaleatorio con semilla (mulberry32): el mismo ruido cada vez. */
export function aleatorio(semilla: number): () => number {
  let estado = semilla >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizar(muestras: Float32Array, pico: number): Float32Array {
  let maximo = 0;
  for (const valor of muestras) {
    maximo = Math.max(maximo, Math.abs(valor));
  }
  if (maximo > 0) {
    for (let i = 0; i < muestras.length; i++) {
      muestras[i] = ((muestras[i] ?? 0) / maximo) * pico;
    }
  }
  return muestras;
}

/**
 * Música posicional: un acorde suave (re mayor con novena) que «respira»
 * despacio. Dura `duracion` segundos y se repite sin cortes.
 */
export function muestrasAcorde(
  frecuenciaMuestreo: number,
  duracion = 8,
  notas: readonly number[] = [146.83, 220, 293.66, 369.99, 329.63],
): Float32Array {
  const total = Math.round(frecuenciaMuestreo * duracion);
  const muestras = new Float32Array(total);
  const ondas = notas.map((nota) => frecuenciaEnBucle(nota, duracion));
  ondas.forEach((frecuencia, indice) => {
    // Cada nota sube y baja de volumen a su ritmo (1 a 4 veces por bucle).
    const respiracion = (indice % 4) + 1;
    for (let i = 0; i < total; i++) {
      const t = i / frecuenciaMuestreo;
      const volumen =
        0.6 + 0.4 * Math.sin((2 * Math.PI * respiracion * t) / duracion);
      muestras[i] =
        (muestras[i] ?? 0) + volumen * Math.sin(2 * Math.PI * frecuencia * t);
    }
  });
  return normalizar(muestras, 0.8);
}

/**
 * Ambiente de la sala: ruido «marrón» (grave, como el rumor de un edificio).
 * Se suaviza el principio y el final para que el bucle no chasquee.
 */
export function muestrasAmbiente(
  frecuenciaMuestreo: number,
  duracion = 6,
  semilla = 7,
): Float32Array {
  const total = Math.round(frecuenciaMuestreo * duracion);
  const muestras = new Float32Array(total);
  const azar = aleatorio(semilla);
  let ultimo = 0;
  for (let i = 0; i < total; i++) {
    ultimo = (ultimo + 0.02 * (azar() * 2 - 1)) / 1.02;
    muestras[i] = ultimo;
  }
  const fundido = Math.round(frecuenciaMuestreo * 0.05);
  for (let i = 0; i < fundido; i++) {
    const factor = i / fundido;
    muestras[i] = (muestras[i] ?? 0) * factor;
    muestras[total - 1 - i] = (muestras[total - 1 - i] ?? 0) * factor;
  }
  return normalizar(muestras, 0.6);
}

/** Un paso: golpe grave que se apaga rápido más un roce de ruido. */
export function muestrasPaso(
  frecuenciaMuestreo: number,
  semilla = 3,
): Float32Array {
  const duracion = 0.16;
  const total = Math.round(frecuenciaMuestreo * duracion);
  const muestras = new Float32Array(total);
  const azar = aleatorio(semilla);
  for (let i = 0; i < total; i++) {
    const t = i / frecuenciaMuestreo;
    const golpe = Math.exp(-t * 45) * Math.sin(2 * Math.PI * 70 * t);
    const roce = Math.exp(-t * 70) * (azar() * 2 - 1) * 0.35;
    muestras[i] = golpe + roce;
  }
  return normalizar(muestras, 0.9);
}

/** Metros entre dos pasos. */
export const ZANCADA = 0.75;

/**
 * Suma lo andado desde el último paso y dice si toca sonar otro. Girar sin
 * andar no suena.
 */
export function contarPasos(
  acumulado: number,
  recorrido: number,
  zancada = ZANCADA,
): { readonly sonar: boolean; readonly acumulado: number } {
  const total = acumulado + Math.max(0, recorrido);
  return total >= zancada
    ? { sonar: true, acumulado: total - zancada }
    : { sonar: false, acumulado: total };
}
