import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        configure: (proxy, options) => {
        proxy.on('error', (err, req, res) => {
          console.error('Proxy error:', err);
        });
        proxy.on('proxyReq', (proxyReq, req, res) => {
          console.log('Proxying request:', req.url);
        });
      }
      }
    }
  }
});
