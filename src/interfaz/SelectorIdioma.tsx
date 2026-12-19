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
      onClick={() => {
        useIdioma.getState().cambiar(otro);
      }}
    >
      {/* El nombre accesible empieza por el texto visible (WCAG 2.5.3). */}
      <span lang={otro}>{textos.idioma.cambiar}</span>
      <span className='solo-lectores'>: {textos.idioma.cambiarEtiqueta}</span>
    </button>
  );
}
