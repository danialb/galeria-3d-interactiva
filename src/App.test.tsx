import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App.tsx';

// happy-dom no tiene WebGL: el lienzo se sustituye por un marcador.
vi.mock('./escena/Escena.tsx', () => ({
  Escena: () => <div data-testid='escena' />,
}));

describe('App', () => {
  it('enseña el título, la escena y la ayuda de controles', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: 'Galería 3D interactiva' }),
    ).toBeDefined();
    expect(screen.getByTestId('escena')).toBeDefined();
    expect(
      screen.getByRole('complementary', { name: 'Controles' }),
    ).toBeDefined();
  });
});
