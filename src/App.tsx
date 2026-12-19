import { lazy, Suspense, useEffect, useState } from 'react';
import { useTextos } from './i18n/idioma.ts';
import { BarraCarga } from './interfaz/BarraCarga.tsx';
import { comprobarWebGLDelNavegador } from './logica/webgl.ts';
import { vistaDesdeAncla, type Vista } from './logica/vistas.ts';
import { Inicio } from './vistas/Inicio.tsx';
import { ListaObras } from './vistas/ListaObras.tsx';
import { SinWebGL } from './vistas/SinWebGL.tsx';

// Carga diferida: Three.js, Fiber, drei y la escena forman un trozo aparte
// que se descarga solo al entrar en la visita.
const Visita = lazy(() => import('./vistas/Visita.tsx'));

function useVista(): Vista {
  const [vista, setVista] = useState(() =>
    vistaDesdeAncla(window.location.hash),
  );
  useEffect(() => {
    const alCambiar = () => {
      setVista(vistaDesdeAncla(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', alCambiar);
    return () => {
      window.removeEventListener('hashchange', alCambiar);
    };
  }, []);
  return vista;
}

/** Elige la vista según el ancla de la dirección (G11). */
export function App() {
  const vista = useVista();
  const textos = useTextos();

  if (vista === 'obras') {
    return <ListaObras />;
  }
  if (vista === 'visita') {
    // Se comprueba WebGL antes de descargar nada de la escena.
    if (comprobarWebGLDelNavegador() === 'sin-webgl') {
      return <SinWebGL />;
    }
    return (
      <Suspense
        fallback={<BarraCarga progreso={null} texto={textos.carga.motor} />}
      >
        <Visita />
      </Suspense>
    );
  }
  return (
    <Inicio
      onEntrar={() => {
        window.location.hash = 'visita';
      }}
    />
  );
}
