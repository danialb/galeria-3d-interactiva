import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';

// Cada prueba de componentes empieza en español (el navegador simulado dice
// que habla inglés). Las pruebas sin navegador (entorno `node`) no lo usan.
beforeEach(async () => {
  if (typeof window !== 'undefined') {
    const { useIdioma } = await import('../i18n/idioma.ts');
    useIdioma.getState().cambiar('es');
  }
});

// Desmonta lo que cada prueba de componentes haya pintado.
afterEach(() => {
  cleanup();
});
