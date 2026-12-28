import { defineConfig, fontProviders } from 'astro/config';

/** A font file from an npm package, served with the site: visitors make no request to a font service. */
const font = (name, cssVariable, file, weight, fallbacks) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks,
  options: { variants: [{ src: [`./node_modules/${file}`], weight, style: 'normal' }] },
});

export default defineConfig({
  site: 'https://jolteditor.com',
  // Without a slash at the end of an address.
  trailingSlash: 'never',
  build: { format: 'file' },
  fonts: [
    font('Nunito', '--font-text', '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2', '200 1000', [
      'system-ui',
      'sans-serif',
    ]),
    font('IBM Plex Mono', '--font-code', '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', 500, [
      'ui-monospace',
      'monospace',
    ]),
  ],
});
