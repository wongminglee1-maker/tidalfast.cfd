import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tidalfast.cfd',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  }
});
