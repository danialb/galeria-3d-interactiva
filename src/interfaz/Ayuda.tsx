import { useTextos } from '../i18n/idioma.ts';

/** Recordatorio de los controles, en HTML encima del lienzo. */
export function Ayuda() {
  const textos = useTextos().visita;
  return (
    <aside className='ayuda' aria-label={textos.controles}>
      <p className='ayuda-escritorio'>{textos.ayudaEscritorio}</p>
      <p className='ayuda-tactil'>{textos.ayudaTactil}</p>
    </aside>
  );
}
