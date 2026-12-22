import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// Keep the editable React sources and produce a portable document for file://.
const standalone = {
  name: 'portfolio-standalone',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const page = bundle['index.html'];
    for (const [name, asset] of Object.entries(bundle)) {
      if (asset.type === 'chunk' && asset.isEntry) {
        const script = asset.code.replaceAll('</script', '<\\/script');
        page.source = page.source.replace(/<script type="module"[^>]+><\/script>/, () => `<script type="module">${script}</script>`);
      } else if (name.endsWith('.css')) {
        page.source = page.source.replace(/<link rel="stylesheet"[^>]+>/, () => `<style>${asset.source}</style>`);
      } else if (asset !== page) {
        this.error(`Unexpected external file in the standalone portfolio: ${name}`);
      }
      if (asset !== page) delete bundle[name];
    }
    for (const font of ['@fontsource/allison', '@fontsource-variable/geist']) {
      page.source += `\n<!-- ${readFileSync('node_modules/' + font + '/LICENSE', 'utf8')} -->`;
    }
  },
};

export default defineConfig({
  publicDir: false,
  plugins: [tailwindcss(), standalone],
  build: { assetsInlineLimit: Infinity, cssCodeSplit: false, modulePreload: false },
  esbuild: { jsx: 'automatic' },
});
