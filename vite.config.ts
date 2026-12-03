import { defineConfig } from 'vite';

// A release id is embedded in the app and written alongside every production build.
const version = Date.now().toString(36);
export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [{
    name: 'release-manifest',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version }) });
    }
  }]
});
