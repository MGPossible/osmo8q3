import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base: './' (relativer Pfad) → funktioniert unter jedem Repository-Namen,
// als Benutzerseite und mit eigener Domain, ohne Konfiguration.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
  },
});
