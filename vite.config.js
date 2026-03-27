import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import compression from 'vite-plugin-compression';

export default defineConfig({
  plugins: [
    react(),
    // Gzip compression for all assets
    compression({ algorithm: 'gzip', ext: '.gz' }),
    // Brotli compression (better ratio than gzip, supported by modern browsers)
    compression({ algorithm: 'brotliCompress', ext: '.br' }),
  ],

  build: {
    // Inline assets smaller than 4kb to save requests
    assetsInlineLimit: 4096,
    // Emit source maps in production for error tracking (remove if not needed)
    sourcemap: false,
    rollupOptions: {
      output: {
        // Manual chunk splitting keeps vendor code cached independently of app code.
        // Users re-downloading only the changed chunk on each deploy.
        manualChunks: {
          // Core React runtime — rarely changes
          'vendor-react': ['react', 'react-dom'],
          // Router — changes less often than app code
          'vendor-router': ['react-router-dom'],
        },
        // Content-hash filenames enable long-term caching
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: ({ name }) => {
          if (/\.(png|jpe?g|webp|svg|gif|avif)$/i.test(name ?? '')) {
            return 'assets/images/[name]-[hash][extname]';
          }
          if (/\.css$/.test(name ?? '')) {
            return 'assets/css/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
    // Warn when any single chunk exceeds 400kb (helps catch regressions)
    chunkSizeWarningLimit: 400,
  },

  // Dependency pre-bundling speeds up cold-start dev server
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
});
