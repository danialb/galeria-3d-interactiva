import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { OBRAS } from '../datos/obras.ts';
import { useVisita } from '../estado/visita.ts';
import { FichaObra } from './FichaObra.tsx';

const [PRIMERA, SEGUNDA] = OBRAS;

function acercarseA(id: string | null) {
  act(() => {
    useVisita.getState().elegirObraCercana(id);
  });
}

describe('FichaObra', () => {
  beforeEach(() => {
    useVisita.getState().reiniciar();
  });

  it('no enseña nada lejos de las obras, pero la zona de avisos existe', () => {
    const { container } = render(<FichaObra />);
    expect(screen.queryByRole('article')).toBeNull();
    expect(container.querySelector('[aria-live="polite"]')).not.toBeNull();
  });

  it('al acercarse enseña título, autor, texto y enlace con la licencia', () => {
    if (!PRIMERA) throw new Error('faltan obras');
    render(<FichaObra />);
    acercarseA(PRIMERA.id);
    expect(
      screen.getByRole('heading', { name: PRIMERA.titulo.es }),
    ).toBeDefined();
    expect(screen.getByText(PRIMERA.texto.es)).toBeDefined();
    expect(
      screen.getByRole('link', { name: 'Ver en el Met' }).getAttribute('href'),
    ).toBe(PRIMERA.enlace);
  });

  it('Escape la cierra hasta acercarse a otra obra', () => {
    if (!PRIMERA || !SEGUNDA) throw new Error('faltan obras');
    render(<FichaObra />);
    acercarseA(PRIMERA.id);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('article')).toBeNull();
    acercarseA(SEGUNDA.id);
    expect(
      screen.getByRole('heading', { name: SEGUNDA.titulo.es }),
    ).toBeDefined();
  });

  it('el botón de cerrar también la cierra', () => {
    if (!PRIMERA) throw new Error('faltan obras');
    render(<FichaObra />);
    acercarseA(PRIMERA.id);
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar la ficha' }));
    expect(screen.queryByRole('article')).toBeNull();
  });
});
