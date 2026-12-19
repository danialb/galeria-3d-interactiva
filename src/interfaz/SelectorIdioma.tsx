import { useIdioma, useTextos } from '../i18n/idioma.ts';
import { otroIdioma } from '../logica/idioma.ts';

/** Botón para pasar al otro idioma (español ⇄ inglés). */
export function SelectorIdioma() {
  const idioma = useIdioma((estado) => estado.idioma);
  const textos = useTextos();
  const otro = otroIdioma(idioma);
  return (
    <button
      type='button'
      className='boton-secundario selector-idioma'
      lang={otro}
      aria-label={textos.idioma.cambiarEtiqueta}
      onClick={() => {
        useIdioma.getState().cambiar(otro);
      }}
    >
      {textos.idioma.cambiar}
    </button>
  );
}
