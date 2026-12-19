import { Canvas } from '@react-three/fiber';
import { TecladoRaton } from '../controles/TecladoRaton.tsx';
import { ALTURA_OJOS, SALIDA } from '../datos/sala.ts';
import { Luces } from './Luces.tsx';
import { Sala } from './Sala.tsx';
import { Visitante } from './Visitante.tsx';

/** Lienzo 3D a pantalla completa con la sala y el visitante. */
export function Escena() {
  return (
    <Canvas
      className='lienzo'
      shadows='percentage'
      camera={{
        fov: 70,
        near: 0.1,
        far: 60,
        position: [SALIDA.posicion.x, ALTURA_OJOS, SALIDA.posicion.z],
        rotation: [0, SALIDA.guinada, 0],
      }}
    >
      <color attach='background' args={['#15130f']} />
      <Luces />
      <Sala />
      <Visitante />
      <TecladoRaton />
    </Canvas>
  );
}
