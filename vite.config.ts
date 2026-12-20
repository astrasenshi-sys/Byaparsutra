import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  DEFAULT_LASTMOD,
  buildRobotsTxt,
  buildSitemapXml,
  getXmlRouteTarget,
  resolveBuildOrigin,
  resolveRequestOrigin,
} from './sitemap-builder.ts';

const rootDir = import.meta.dirname;

function createStaticAndXmlMiddleware() {
  return (
    req: {url?: string; headers: Record<string, string | string[] | undefined>},
    res: {
      statusCode: number;
      setHeader: (name: string, value: string) => void;
      end: (body: string) => void;
    },
    next: () => void
  ) => {
    const url = req.url || '';
    const [pathname, search] = url.split('?');
    const xmlTarget = getXmlRouteTarget(pathname);
    if (xmlTarget) {
      const origin = resolveRequestOrigin(
        req.headers,
        process.env.APP_URL,
        process.env.SITE_URL
      );
      const xml = buildSitemapXml(origin, DEFAULT_LASTMOD, xmlTarget);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.end(xml);
      return;
    }
    if (pathname === '/robots.txt') {
      const origin = resolveRequestOrigin(
        req.headers,
        process.env.APP_URL,
        process.env.SITE_URL
      );
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end(buildRobotsTxt(origin));
      return;
    }
    const suffix = search ? `?${search}` : '';
    if (pathname === '/support' || pathname === '/support/') {
      req.url = `/support.html${suffix}`;
    } else if (pathname === '/pricing' || pathname === '/pricing/') {
      req.url = `/pricing.html${suffix}`;
    } else if (pathname === '/inbox' || pathname === '/inbox/') {
      req.url = `/inbox.html${suffix}`;
    }
    next();
  };
}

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
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distSrcAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distSrcAssets, {recursive: true, force: true});
          }
          const rootAssets = path.resolve(rootDir, 'assets');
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
            'inbox.html',
            'inbox.css',
            'inbox.js',
            'inbox-logic.js',
            'firebase-inquiry.js',
          ];
          for (const fileName of rootFiles) {
            const srcFile = path.resolve(rootDir, fileName);
            const distFile = path.resolve(distDir, fileName);
            if (fs.existsSync(distDir) && fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, distFile);
            }
          }
          if (fs.existsSync(distDir)) {
            const buildOrigin = resolveBuildOrigin(
              process.env.SITE_URL,
              process.env.APP_URL
            );
            fs.writeFileSync(
              path.resolve(distDir, 'sitemap.xml'),
              buildSitemapXml(buildOrigin, DEFAULT_LASTMOD, 'all')
            );
            fs.writeFileSync(
              path.resolve(distDir, 'xml'),
              buildSitemapXml(buildOrigin, DEFAULT_LASTMOD, 'all')
            );
            fs.writeFileSync(
              path.resolve(distDir, 'index.xml'),
              buildSitemapXml(buildOrigin, DEFAULT_LASTMOD, 'index')
            );
            fs.writeFileSync(
              path.resolve(distDir, 'pricing.xml'),
              buildSitemapXml(buildOrigin, DEFAULT_LASTMOD, 'pricing')
            );
            fs.writeFileSync(
              path.resolve(distDir, 'support.xml'),
              buildSitemapXml(buildOrigin, DEFAULT_LASTMOD, 'support')
            );
            fs.writeFileSync(
              path.resolve(distDir, 'robots.txt'),
              buildRobotsTxt(buildOrigin)
            );
          }
        },
      },
      {
        name: 'clean-static-page-routes',
        configureServer(server) {
          server.middlewares.use(createStaticAndXmlMiddleware());
        },
        configurePreviewServer(server) {
          server.middlewares.use(createStaticAndXmlMiddleware());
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
        '@': path.resolve(rootDir, '.'),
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
