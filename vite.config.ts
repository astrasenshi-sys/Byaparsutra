import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  buildSitemapXml,
  isXmlRoutePathname,
  resolveRequestOrigin,
} from './sitemap-builder';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distSrcAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distSrcAssets, {recursive: true, force: true});
          }
          const rootAssets = path.resolve(__dirname, 'assets');
          const distRootAssets = path.resolve(distDir, 'assets');
          if (fs.existsSync(distDir) && fs.existsSync(rootAssets)) {
            fs.cpSync(rootAssets, distRootAssets, {recursive: true, force: true});
          }
          const rootFiles = [
            'script.js',
            'style.css',
            'pricing.html',
            'pricing.css',
            'pricing.js',
            'support.html',
            'support.css',
            'support.js',
            'sitemap.xml',
            'xml',
            'robots.txt',
          ];
          for (const fileName of rootFiles) {
            const srcFile = path.resolve(__dirname, fileName);
            const distFile = path.resolve(distDir, fileName);
            if (fs.existsSync(distDir) && fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, distFile);
            }
          }
        },
      },
      {
        name: 'clean-static-page-routes',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = req.url || '';
            const [pathname, search] = url.split('?');
            if (isXmlRoutePathname(pathname)) {
              const origin = resolveRequestOrigin(
                req.headers as Record<string, string | string[] | undefined>,
                process.env.APP_URL
              );
              const xml = buildSitemapXml(origin);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              res.setHeader('X-Content-Type-Options', 'nosniff');
              res.end(xml);
              return;
            }
            const suffix = search ? `?${search}` : '';
            if (pathname === '/support' || pathname === '/support/') {
              req.url = `/support.html${suffix}`;
            } else if (pathname === '/pricing' || pathname === '/pricing/') {
              req.url = `/pricing.html${suffix}`;
            }
            next();
          });
        },
        configurePreviewServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = req.url || '';
            const [pathname, search] = url.split('?');
            if (isXmlRoutePathname(pathname)) {
              const origin = resolveRequestOrigin(
                req.headers as Record<string, string | string[] | undefined>,
                process.env.APP_URL
              );
              const xml = buildSitemapXml(origin);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              res.setHeader('X-Content-Type-Options', 'nosniff');
              res.end(xml);
              return;
            }
            const suffix = search ? `?${search}` : '';
            if (pathname === '/support' || pathname === '/support/') {
              req.url = `/support.html${suffix}`;
            } else if (pathname === '/pricing' || pathname === '/pricing/') {
              req.url = `/pricing.html${suffix}`;
            }
            next();
          });
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
