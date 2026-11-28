import { defineConfig } from 'astro/config';

// BASE erlaubt Vorschauen unter einem Unterpfad; für nom.jaok.eu bleibt es "/".
export default defineConfig({
  site: 'https://nom.jaok.eu',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
