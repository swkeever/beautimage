import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, mode }) => {
  const { REACT_APP_ACCESS_KEY: accessKey } = loadEnv(mode, process.cwd(), 'REACT_APP_');

  return {
    base: command === 'build' ? '/beautimage/' : '/',
    define: {
      // Preserve the existing public-key variable without exposing other REACT_APP_* values.
      'import.meta.env.REACT_APP_ACCESS_KEY': JSON.stringify(accessKey ?? ''),
    },
    plugins: [react()],
    build: { outDir: 'build' },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/setupTests.js',
    },
  };
});
