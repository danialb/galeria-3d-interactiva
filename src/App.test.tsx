import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App.tsx';

describe('App', () => {
  it('enseña el título de la galería', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: 'Galería 3D interactiva' }),
    ).toBeDefined();
  });
});
