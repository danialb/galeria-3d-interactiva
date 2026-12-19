import { Canvas } from '@react-three/fiber';
import { TecladoRaton } from '../controles/TecladoRaton.tsx';
import { OBRAS_COLOCADAS } from '../datos/colocacion.ts';
import { ALTURA_OJOS, SALIDA } from '../datos/sala.ts';
import { Sonido } from '../sonido/Sonido.tsx';
import { hayQueMedir, Medidor } from './Medidor.tsx';
import { Calidad } from './Calidad.tsx';
import { Luces } from './Luces.tsx';
import { Obra } from './Obra.tsx';
import { Sala } from './Sala.tsx';
import { Visitante } from './Visitante.tsx';

interface PropiedadesContenido {
  /** Ver `Luces`: las pruebas sin tarjeta gráfica lo apagan. */
  readonly conEntorno?: boolean;
}

/** Todo lo que va dentro del lienzo: sala, obras, luces y visitante. */
export function ContenidoEscena({ conEntorno = true }: PropiedadesContenido) {
  return (
    <>
      <Calidad />
      <color attach='background' args={['#15130f']} />
      <Luces conEntorno={conEntorno} />
      <Sala
        renderHueco={(hueco) => {
          const colocada = OBRAS_COLOCADAS.find((c) => c.hueco.id === hueco.id);
          return colocada ? <Obra {...colocada} /> : null;
        }}
      />
      <Visitante />
      <TecladoRaton />
      <Sonido />
      {hayQueMedir(window.location.search) && <Medidor />}
    </>
  );
}

interface PropiedadesEscena {
  /** Se llama si el navegador libera la tarjeta gráfica a mitad de visita. */
  readonly onContextoPerdido?: () => void;
}

/** Lienzo 3D a pantalla completa. */
export function Escena({ onContextoPerdido }: PropiedadesEscena) {
  return (
    <Canvas
      className='lienzo'
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (evento) => {
          evento.preventDefault();
          onContextoPerdido?.();
        });
      }}
      shadows='percentage'
      camera={{
        fov: 70,
        near: 0.1,
        far: 60,
        position: [SALIDA.posicion.x, ALTURA_OJOS, SALIDA.posicion.z],
        rotation: [0, SALIDA.guinada, 0],
      }}
    >
      <ContenidoEscena />
    </Canvas>
  );
}
