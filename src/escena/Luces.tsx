import { useThree } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { Object3D, PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ALTO_SALA, LAMPARAS } from '../datos/sala.ts';
import { useVisita } from '../estado/visita.ts';
import { AJUSTES } from '../logica/calidad.ts';

/**
 * Luz de entorno generada por código (decisión G5): una «habitación» de
 * Three.js convertida en mapa de reflejos. Da luz suave y reflejos sin
 * descargar ningún HDRI.
 */
function Entorno() {
  const obtener = useThree((estado) => estado.get);

  useEffect(() => {
    const { gl, scene } = obtener();
    const generador = new PMREMGenerator(gl);
    const habitacion = new RoomEnvironment();
    const mapa = generador.fromScene(habitacion, 0.04).texture;
    scene.environment = mapa;
    scene.environmentIntensity = 0.35;
    habitacion.dispose();
    generador.dispose();
    return () => {
      scene.environment = null;
      mapa.dispose();
    };
  }, [obtener]);

  return null;
}

interface PropiedadesFoco {
  readonly x: number;
  readonly z: number;
  readonly sombra: boolean;
  /** Lado del mapa de sombras (según la calidad, docs/OBJETIVOS.md §4). */
  readonly tamanoSombras: number;
}

/** Foco del techo que apunta al suelo, bajo una lámpara. */
function Foco({ x, z, sombra, tamanoSombras }: PropiedadesFoco) {
  // El objetivo del foco tiene que estar en la escena para que se actualice.
  const [objetivo] = useState(() => {
    const punto = new Object3D();
    punto.position.set(x, 0, z);
    return punto;
  });

  return (
    <>
      <primitive object={objetivo} />
      <spotLight
        name={sombra ? 'foco-con-sombra' : 'foco'}
        position={[x, ALTO_SALA - 0.35, z]}
        target={objetivo}
        angle={1.05}
        penumbra={0.7}
        intensity={45}
        distance={14}
        decay={2}
        color='#fff1d6'
        castShadow={sombra}
        shadow-mapSize={[tamanoSombras, tamanoSombras]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-near={0.5}
        shadow-camera-far={12}
      />
    </>
  );
}

/**
 * Iluminación en tiempo real: entorno generado, una luz de cielo muy suave y
 * un foco bajo cada lámpara; los dos primeros proyectan sombras.
 */
interface PropiedadesLuces {
  /**
   * Generar la luz de entorno. Las pruebas sin tarjeta gráfica lo apagan:
   * el renderizador simulado no sabe dibujar el mapa de reflejos.
   */
  readonly conEntorno?: boolean;
}

export function Luces({ conEntorno = true }: PropiedadesLuces) {
  const { focosConSombra, tamanoSombras } = useVisita(
    (estado) => AJUSTES[estado.calidad],
  );
  return (
    <group name='luces'>
      {conEntorno && <Entorno />}
      <hemisphereLight args={['#fff8ec', '#4a3a2a', 0.35]} />
      {LAMPARAS.map((lampara, indice) => (
        <Foco
          // La clave cambia con la calidad: el foco se crea de nuevo con su
          // mapa de sombras del tamaño nuevo (Three.js no lo redimensiona).
          key={`${lampara.id}-${String(tamanoSombras)}`}
          x={lampara.centro.x}
          z={lampara.centro.z}
          sombra={indice < focosConSombra}
          tamanoSombras={tamanoSombras}
        />
      ))}
    </group>
  );
}
