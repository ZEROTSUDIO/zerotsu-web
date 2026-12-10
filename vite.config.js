import { defineConfig } from 'vite';
import { resolve } from 'path';

const cleanPages = new Set(['/layanan', '/portofolio', '/kontak']);

function cleanUrlsPlugin() {
  const rewrite = (req, _res, next) => {
    if (req.url) {
      const [pathname, query] = req.url.split('?');
      const normalized = pathname.endsWith('/') && pathname.length > 1
        ? pathname.slice(0, -1)
        : pathname;
      if (cleanPages.has(normalized)) {
        req.url = `${normalized}.html${query ? `?${query}` : ''}`;
      }
    }
    next();
  };

  return {
    name: 'zerotsudios-clean-urls',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [cleanUrlsPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        layanan: resolve(__dirname, 'layanan.html'),
        portofolio: resolve(__dirname, 'portofolio.html'),
        kontak: resolve(__dirname, 'kontak.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
});
