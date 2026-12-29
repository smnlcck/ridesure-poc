import { defineConfig } from 'astro/config';

// GitHub Pages serves the site from /ridesure-poc.
// Remove "base" when the site moves to its own domain.
export default defineConfig({
  base: '/ridesure-poc',
});
