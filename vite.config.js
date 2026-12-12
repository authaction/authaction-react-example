import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keeps the REACT_APP_ variable names the Amplify app and .env already use.
  envPrefix: 'REACT_APP_',
  // Amplify serves build/, as it did with Create React App.
  build: { outDir: 'build' },
  server: { port: 3000 },
  preview: { port: 3000 },
});
