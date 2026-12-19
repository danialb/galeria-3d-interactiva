import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { Audio, AudioListener, PositionalAudio, Vector3 } from 'three';
import { FUENTE_MUSICA } from '../datos/sala.ts';
import { useVisita } from '../estado/visita.ts';
import {
  contarPasos,
  muestrasAcorde,
  muestrasAmbiente,
  muestrasPaso,
} from '../logica/sonido.ts';

/** Volúmenes (0 a 1): el ambiente apenas se nota; la música, al acercarse. */
const VOLUMEN_AMBIENTE = 0.08;
const VOLUMEN_MUSICA = 0.5;
const VOLUMEN_PASOS = 0.25;

function bufer(contexto: AudioContext, muestras: Float32Array): AudioBuffer {
  const resultado = contexto.createBuffer(
    1,
    muestras.length,
    contexto.sampleRate,
  );
  resultado.copyToChannel(new Float32Array(muestras), 0);
  return resultado;
}

interface Fuentes {
  readonly oyente: AudioListener;
  readonly ambiente: Audio;
  readonly musica: PositionalAudio;
  readonly paso: Audio;
}

/**
 * Sonido de la visita (hito H10): ambiente, música posicional en el fondo
 * este y pasos al andar. **No existe hasta que el visitante lo activa**
 * (G6): solo entonces se crea el contexto de audio, dentro del gesto del
 * clic, como piden los navegadores. Todo se genera por código (G30).
 */
function SonidoActivo() {
  const camara = useThree((estado) => estado.camera);
  const escena = useThree((estado) => estado.scene);
  const fuentes = useRef<Fuentes | null>(null);
  const anterior = useRef(new Vector3());
  const andado = useRef(0);

  useEffect(() => {
    const oyente = new AudioListener();
    camara.add(oyente);
    const contexto = oyente.context;
    const muestreo = contexto.sampleRate;

    const ambiente = new Audio(oyente);
    ambiente.setBuffer(bufer(contexto, muestrasAmbiente(muestreo)));
    ambiente.setLoop(true);
    ambiente.setVolume(VOLUMEN_AMBIENTE);

    const musica = new PositionalAudio(oyente);
    musica.setBuffer(bufer(contexto, muestrasAcorde(muestreo)));
    musica.setLoop(true);
    musica.setVolume(VOLUMEN_MUSICA);
    musica.setRefDistance(2).setRolloffFactor(1.5).setMaxDistance(25);
    musica.position.set(
      FUENTE_MUSICA.centro.x,
      FUENTE_MUSICA.altura,
      FUENTE_MUSICA.centro.z,
    );
    musica.name = 'fuente-musica';
    escena.add(musica);

    const paso = new Audio(oyente);
    paso.setBuffer(bufer(contexto, muestrasPaso(muestreo)));
    paso.setVolume(VOLUMEN_PASOS);

    anterior.current.copy(camara.position);
    fuentes.current = { oyente, ambiente, musica, paso };
    void contexto.resume().then(() => {
      ambiente.play();
      musica.play();
      useVisita.getState().marcarSonando(true);
    });

    return () => {
      for (const fuente of [ambiente, musica, paso]) {
        if (fuente.isPlaying) {
          fuente.stop();
        }
        fuente.disconnect();
      }
      escena.remove(musica);
      camara.remove(oyente);
      fuentes.current = null;
      useVisita.getState().marcarSonando(false);
    };
  }, [camara, escena]);

  useFrame(() => {
    const actuales = fuentes.current;
    if (!actuales) {
      return;
    }
    const recorrido = Math.hypot(
      camara.position.x - anterior.current.x,
      camara.position.z - anterior.current.z,
    );
    anterior.current.copy(camara.position);
    const pasos = contarPasos(andado.current, recorrido);
    andado.current = pasos.acumulado;
    if (pasos.sonar) {
      if (actuales.paso.isPlaying) {
        actuales.paso.stop();
      }
      actuales.paso.play();
    }
  });

  return null;
}

export function Sonido() {
  const activado = useVisita((estado) => estado.sonidoActivado);
  return activado ? <SonidoActivo /> : null;
}
