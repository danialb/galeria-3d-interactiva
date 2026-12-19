import { Canvas } from '@react-three/fiber';
import { ALTURA_OJOS, SALIDA } from '../datos/sala.ts';
import { Sala } from './Sala.tsx';

/** Lienzo 3D a pantalla completa con la sala. */
export function Escena() {
  return (
    <Canvas
      className='lienzo'
      camera={{
        fov: 70,
        near: 0.1,
        far: 60,
        position: [SALIDA.posicion.x, ALTURA_OJOS, SALIDA.posicion.z],
        rotation: [0, SALIDA.guinada, 0],
      }}
    >
      <color attach='background' args={['#15130f']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 8, 2]} intensity={1.2} />
      <Sala />
    </Canvas>
  );
}
