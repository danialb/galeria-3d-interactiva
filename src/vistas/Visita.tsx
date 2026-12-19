import { useProgress } from '@react-three/drei';
import { useEffect, useState } from 'react';
import { Tactil } from '../controles/Tactil.tsx';
import { liberarCargadores } from '../escena/cargadores.ts';
import { Escena } from '../escena/Escena.tsx';
import { useVisita } from '../estado/visita.ts';
import { Ayuda } from '../interfaz/Ayuda.tsx';
import { BotonSonido } from '../interfaz/BotonSonido.tsx';
import { PanelMedida } from '../interfaz/PanelMedida.tsx';
import { BarraCarga } from '../interfaz/BarraCarga.tsx';
import { FichaObra } from '../interfaz/FichaObra.tsx';
import { useTextos } from '../i18n/idioma.ts';
import { SinWebGL } from './SinWebGL.tsx';

/**
 * La visita: lienzo 3D y, encima, la interfaz en HTML. Este módulo y todo
 * Three.js se descargan solo al pulsar «Entrar» (`React.lazy` en `App`).
 */
export default function Visita() {
  const { active: cargando, progress: progreso } = useProgress();
  const escenaLista = useVisita((estado) => estado.escenaLista);
  const [contextoPerdido, setContextoPerdido] = useState(false);
  const textos = useTextos();

  useEffect(
    () => () => {
      useVisita.getState().reiniciar();
      liberarCargadores();
    },
    [],
  );

  if (contextoPerdido) {
    return <SinWebGL motivo='contexto-perdido' />;
  }

  const mostrarBarra = !escenaLista || cargando;

  return (
    <main className='visita'>
      <h1 className='solo-lectores'>{textos.visita.titulo}</h1>
      <Escena
        onContextoPerdido={() => {
          setContextoPerdido(true);
        }}
      />
      <Tactil />
      <FichaObra />
      <Ayuda />
      <a className='boton-salir' href='#inicio'>
        {textos.visita.salir}
      </a>
      <BotonSonido />
      <PanelMedida />
      {mostrarBarra && (
        <BarraCarga
          progreso={cargando ? progreso : escenaLista ? 100 : null}
          texto={textos.carga.sala}
        />
      )}
    </main>
  );
}
