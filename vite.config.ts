import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Rutas que se enlazan desde fuera (las apps y Google Play): GitHub Pages solo sirve ficheros, así que
// sin un index.html propio respondían 404 (la web se veía igual gracias a la redirección de 404.html,
// pero Google Play comprueba que la URL de la política de privacidad responda bien)
const staticRoutes: Record<string, string> = {
  privacidad: 'Política de Privacidad | Baura',
  terminos: 'Términos de Uso | Baura',
  'eliminar-cuenta': 'Eliminar tu cuenta | Baura',
};

function staticRoutePages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-route-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf-8');
      for (const [route, title] of Object.entries(staticRoutes)) {
        fs.mkdirSync(path.join(outDir, route), { recursive: true });
        fs.writeFileSync(
          path.join(outDir, route, 'index.html'),
          html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
        );
      }
    },
  };
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      base: '/',
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), staticRoutePages()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
