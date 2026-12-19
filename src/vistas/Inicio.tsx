import { useTextos } from '../i18n/idioma.ts';
import { SelectorIdioma } from '../interfaz/SelectorIdioma.tsx';

interface PropiedadesInicio {
  readonly onEntrar: () => void;
}

/** Portada ligera, sin Three.js: se descarga en un momento. */
export function Inicio({ onEntrar }: PropiedadesInicio) {
  const textos = useTextos().portada;
  return (
    <main className='portada'>
      <SelectorIdioma />
      <h1>{textos.titulo}</h1>
      <p className='portada-entradilla'>{textos.entradilla}</p>
      <div className='portada-botones'>
        <button type='button' className='boton-principal' onClick={onEntrar}>
          {textos.entrar}
        </button>
        <a className='boton-secundario' href='#obras'>
          {textos.verLista}
        </a>
      </div>
      <p className='portada-nota'>{textos.nota}</p>
    </main>
  );
}
