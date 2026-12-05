import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Tells browsers exactly what this site may load, so a tracker or embed can't be added by accident. GitHub Pages can't set
 * response headers, so it goes in the page itself. Only in builds: Vite's dev server needs inline scripts.
 */
function contentSecurityPolicy(supabaseUrl: string): Plugin {
  const archives = 'https://coverartarchive.org https://archive.org https://*.archive.org';
  const policy = [
    "default-src 'none'",
    "script-src 'self'",
    // React sets style attributes for sizes and animation timing.
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    `img-src 'self' data: ${archives}`,
    `connect-src 'self' ${supabaseUrl ? new URL(supabaseUrl).origin : ''} https://musicbrainz.org ${archives}`,
    "manifest-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: (html) => html.replace('<meta charset="UTF-8" />', `$&\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`),
  };
}

/** Publishes the license of every package that ends up in the site, fonts included, as their licenses require. */
function thirdPartyLicenses(): Plugin {
  return {
    name: 'third-party-licenses',
    apply: 'build',
    generateBundle() {
      const packages = new Map<string, string>();
      for (const id of this.getModuleIds()) {
        const match = /^(.*[\\/]node_modules[\\/]((?:@[^\\/]+[\\/])?[^\\/]+))[\\/]/.exec(id);
        if (match && existsSync(match[1])) packages.set(match[2].replace(/\\/g, '/'), match[1]);
      }
      const notices = [...packages]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, dir]) => {
          const file = readdirSync(dir).find((f) => /^licen[cs]e/i.test(f));
          return `${'='.repeat(78)}\n${name}\n${'='.repeat(78)}\n\n${file ? readFileSync(join(dir, file), 'utf8').trim() : `See the license in ${name}'s package.`}\n`;
        });
      this.emitFile({ type: 'asset', fileName: 'third-party-licenses.txt', source: `Open-source software used by VinylWrapped\n\n${notices.join('\n')}` });
    },
  };
}

// The app is served from GitHub Pages under /<repo>/ and uses hash routing,
// so a relative base works no matter what the repository is called.
export default defineConfig(({ mode }) => ({
  root: 'web',
  base: './',
  envDir: '..',
  plugins: [react(), contentSecurityPolicy(loadEnv(mode, import.meta.dirname, 'VITE_').VITE_SUPABASE_URL ?? ''), thirdPartyLicenses()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
}));
