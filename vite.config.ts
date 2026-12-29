import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_']);
  const processEnvDefines: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    base: '/',
    plugins: [react(), tailwindcss()],
    server: { host: true, allowedHosts: true as const },
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
    build: {
      rollupOptions: {
        input: {
          home: 'index.html',
          notfound: '404.html',
          blog: 'blog/index.html',
          distros: 'distros.html',
          files: 'files/index.html',
          ayos: 'ayos/index.html',
          ayosDocs: 'ayos/docs/index.html',
          ayosReconstruction: 'ayos/docs/reconstruction.html',
          ayosInstallation: 'ayos/docs/installation.html',
        },
      },
    },
  };
});
