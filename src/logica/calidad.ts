/**
 * Calidad adaptada al dispositivo (docs/OBJETIVOS.md §3 y §4). Funciones
 * puras: la escena las llama en cada fotograma (`escena/Calidad.tsx`).
 */

export type NivelCalidad = 'baja' | 'media' | 'alta';

export const NIVELES: readonly NivelCalidad[] = ['baja', 'media', 'alta'];

export interface AjustesCalidad {
  /** Densidad de píxeles máxima (resolución). */
  readonly dprMaximo: number;
  /** Lado del mapa de sombras. */
  readonly tamanoSombras: number;
  /** Cuántos focos proyectan sombra. */
  readonly focosConSombra: number;
  /** Lado del cuadro en KTX2 que se pide al acercarse. */
  readonly ladoCuadroCerca: 512 | 1024;
  /** A cuántos metros se pide el cuadro bueno (infinito: desde el principio). */
  readonly distanciaCuadroBueno: number;
  /** Multiplica las distancias de los niveles de detalle (LOD). */
  readonly factorDetalle: number;
}

/** Tabla de docs/OBJETIVOS.md §4. */
export const AJUSTES: Readonly<Record<NivelCalidad, AjustesCalidad>> = {
  baja: {
    dprMaximo: 1,
    tamanoSombras: 512,
    focosConSombra: 1,
    ladoCuadroCerca: 512,
    distanciaCuadroBueno: 0,
    factorDetalle: 0.6,
  },
  media: {
    dprMaximo: 1.5,
    tamanoSombras: 1024,
    focosConSombra: 2,
    ladoCuadroCerca: 1024,
    distanciaCuadroBueno: 4,
    factorDetalle: 1,
  },
  alta: {
    dprMaximo: 2,
    tamanoSombras: 2048,
    focosConSombra: 2,
    ladoCuadroCerca: 1024,
    distanciaCuadroBueno: Number.POSITIVE_INFINITY,
    factorDetalle: 1.5,
  },
};

/** Lo que el navegador dice del dispositivo (puede no saberlo todo). */
export interface Dispositivo {
  /** Pantalla táctil como entrada principal (`pointer: coarse`). */
  readonly tactil: boolean;
  /** `navigator.hardwareConcurrency`. */
  readonly nucleos?: number;
  /** `navigator.deviceMemory`, en GB (solo Chrome; redondeado). */
  readonly memoriaGB?: number;
}

/**
 * Nivel con el que se empieza. Un móvil empieza en «media» (o «baja» si es
 * modesto) y no pasa de ahí, para no gastar batería; un ordenador empieza
 * en «alta».
 */
export function nivelInicial(dispositivo: Dispositivo): NivelCalidad {
  // Un móvil de 4 núcleos es antiguo; un ordenador de 4 núcleos, normal.
  const nucleosMinimos = dispositivo.tactil ? 4 : 2;
  const modesto =
    (dispositivo.memoriaGB !== undefined && dispositivo.memoriaGB <= 2) ||
    (dispositivo.nucleos !== undefined &&
      dispositivo.nucleos <= nucleosMinimos);
  if (modesto) {
    return 'baja';
  }
  return dispositivo.tactil ? 'media' : 'alta';
}

export function nivelMaximo(dispositivo: Dispositivo): NivelCalidad {
  return dispositivo.tactil ? 'media' : 'alta';
}

/** `?calidad=baja|media|alta` fija el nivel (para medir y probar). */
export function nivelDesdeBusqueda(busqueda: string): NivelCalidad | null {
  const valor = new URLSearchParams(busqueda).get('calidad');
  return NIVELES.find((nivel) => nivel === valor) ?? null;
}

/** Umbrales de docs/OBJETIVOS.md §3. */
export const VENTANA_S = 2;
export const FPS_BAJAR = 28;
export const FPS_SUBIR = 55;
export const TIEMPO_PARA_SUBIR_S = 5;
/** Un fotograma de más de 1 s es una pestaña en segundo plano: no cuenta. */
const PAUSA_S = 1;

export interface Vigilancia {
  readonly nivel: NivelCalidad;
  readonly maximo: NivelCalidad;
  /** Tiempo y fotogramas acumulados en la ventana actual. */
  readonly tiempo: number;
  readonly fotogramas: number;
  /** Segundos seguidos por encima de `FPS_SUBIR`. */
  readonly tiempoHolgado: number;
}

export function empezarVigilancia(
  nivel: NivelCalidad,
  maximo: NivelCalidad,
): Vigilancia {
  return { nivel, maximo, tiempo: 0, fotogramas: 0, tiempoHolgado: 0 };
}

function indice(nivel: NivelCalidad): number {
  return NIVELES.indexOf(nivel);
}

function nivelEn(posicion: number): NivelCalidad {
  return NIVELES[Math.min(Math.max(posicion, 0), NIVELES.length - 1)] ?? 'baja';
}

/**
 * Suma un fotograma de `dt` segundos. Cada `VENTANA_S` segundos mira la
 * media: si cae de `FPS_BAJAR`, baja un nivel; si pasa de `FPS_SUBIR`
 * durante `TIEMPO_PARA_SUBIR_S` seguidos, sube uno (sin pasar del máximo).
 */
export function vigilar(estado: Vigilancia, dt: number): Vigilancia {
  if (dt <= 0 || dt > PAUSA_S) {
    return estado;
  }
  const tiempo = estado.tiempo + dt;
  const fotogramas = estado.fotogramas + 1;
  if (tiempo < VENTANA_S) {
    return { ...estado, tiempo, fotogramas };
  }
  const fps = fotogramas / tiempo;
  const reinicio = { tiempo: 0, fotogramas: 0 };
  if (fps < FPS_BAJAR) {
    return {
      ...estado,
      ...reinicio,
      nivel: nivelEn(indice(estado.nivel) - 1),
      tiempoHolgado: 0,
    };
  }
  if (fps <= FPS_SUBIR) {
    return { ...estado, ...reinicio, tiempoHolgado: 0 };
  }
  const tiempoHolgado = estado.tiempoHolgado + tiempo;
  if (tiempoHolgado >= TIEMPO_PARA_SUBIR_S) {
    const subido = nivelEn(indice(estado.nivel) + 1);
    return {
      ...estado,
      ...reinicio,
      nivel: indice(subido) > indice(estado.maximo) ? estado.nivel : subido,
      tiempoHolgado: 0,
    };
  }
  return { ...estado, ...reinicio, tiempoHolgado };
}
