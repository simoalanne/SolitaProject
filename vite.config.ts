import react from "@vitejs/plugin-react";
import type { RequestListener } from "node:http";
import { defineConfig, loadEnv, type Plugin } from "vite";

// In development the API is served by the Vite dev server itself, mirroring the
// Vercel deployment where /api/* is handled by the serverless function in api/.
// The app is loaded per request so backend changes apply without restarts.
const devApi = (): Plugin => ({
  name: "dev-api",
  configureServer(server) {
    Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ""));
    server.middlewares.use("/api", async (req, res) => {
      req.url = req.originalUrl;
      const { default: app } = (await server.ssrLoadModule("/server/app.ts")) as {
        default: RequestListener;
      };
      app(req, res);
    });
  },
});

export default defineConfig({
  plugins: [react(), devApi()],
});
