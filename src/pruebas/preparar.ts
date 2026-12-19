import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Desmonta lo que cada prueba de componentes haya pintado.
afterEach(() => {
  cleanup();
});
