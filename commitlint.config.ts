import type { UserConfig } from '@commitlint/types';

/** Mensajes de commit con prefijo convencional (`feat:`, `docs:`…). */
const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
};

export default config;
