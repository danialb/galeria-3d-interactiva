import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App.tsx';

// happy-dom no tiene WebGL: la visita se sustituye por un marcador.
vi.mock('./vistas/Visita.tsx', () => ({
  default: () => <div data-testid='visita' />,
}));

const comprobar = vi.hoisted(() => vi.fn(() => 'webgl2'));
vi.mock('./logica/webgl.ts', () => ({
  comprobarWebGLDelNavegador: comprobar,
}));

function irA(ancla: string) {
  act(() => {
    window.location.hash = ancla;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}

describe('App', () => {
  afterEach(() => {
    irA('');
  });

  it('la portada tiene el título, «Entrar» y el enlace a la lista', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: 'Galería 3D interactiva' }),
    ).toBeDefined();
    expect(
      screen.getByRole('button', { name: 'Entrar en la galería' }),
    ).toBeDefined();
    expect(
      screen
        .getByRole('link', { name: 'Ver la lista de obras' })
        .getAttribute('href'),
    ).toBe('#obras');
  });

  it('«Entrar» carga la visita de forma diferida', async () => {
    render(<App />);
    act(() => {
      screen.getByRole('button', { name: 'Entrar en la galería' }).click();
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(await screen.findByTestId('visita')).toBeDefined();
  });

  it('sin WebGL enseña un mensaje claro y el enlace a la lista, sin cargar la escena', () => {
    comprobar.mockReturnValueOnce('sin-webgl');
    render(<App />);
    irA('#visita');
    expect(screen.getByRole('alert')).toBeDefined();
    expect(
      screen.getByRole('heading', {
        name: 'Tu navegador no puede mostrar la galería en 3D',
      }),
    ).toBeDefined();
    expect(
      screen.getByRole('link', { name: 'Ver la lista de obras' }),
    ).toBeDefined();
    expect(screen.queryByTestId('visita')).toBeNull();
  });

  it('#obras enseña la lista con las 8 obras', () => {
    render(<App />);
    irA('#obras');
    expect(
      screen.getByRole('heading', { name: 'Obras de la galería', level: 1 }),
    ).toBeDefined();
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8);
  });
});
