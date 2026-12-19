import { Tactil } from './controles/Tactil.tsx';
import { Escena } from './escena/Escena.tsx';
import { FichaObra } from './interfaz/FichaObra.tsx';
import { Ayuda } from './interfaz/Ayuda.tsx';

/** Elige la vista según el ancla de la dirección (G11). */
export function App() {
  return (
    <main className='visita'>
      <h1 className='solo-lectores'>Galería 3D interactiva</h1>
      <Escena />
      <Tactil />
      <FichaObra />
      <Ayuda />
    </main>
  );
}
