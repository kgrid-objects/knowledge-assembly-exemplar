import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig(({ mode }) => {
  const standalone = mode === 'standalone';

  return {
    base: './',
    plugins: standalone ? [viteSingleFile({ useRecommendedBuildConfig: false })] : [],
    build: {
      outDir: standalone ? 'dist-standalone' : 'dist',
      assetsInlineLimit: standalone ? Infinity : 4096,
      modulePreload: false,
      cssCodeSplit: false,
      rolldownOptions: {
        output: {
          codeSplitting: false
        }
      }
    }
  };
});
