import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const readJsonBody = async (req) => {
  const chunks = [];

  for await (const chunk of req) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) return {};

  const rawBody = Buffer.concat(chunks).toString("utf8");
  if (!rawBody) return {};

  return JSON.parse(rawBody);
};

const runApiHandler = async (req, res, handlerPath) => {
  try {
    if (req.headers["content-type"]?.includes("application/json")) {
      req.body = await readJsonBody(req);
    }

    res.status = (statusCode) => {
      res.statusCode = statusCode;
      return res;
    };

    res.json = (body) => {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(body));
      return res;
    };

    const { default: handler } = await import(handlerPath);
    await handler(req, res);
  } catch (error) {
    console.error("Local API route failed", error);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "Local API route failed" }));
  }
};

const vercelApiDevPlugin = () => ({
  name: "vercel-api-dev",
  config(_, { mode }) {
    const env = loadEnv(mode, process.cwd(), "");

    for (const [key, value] of Object.entries(env)) {
      process.env[key] ??= value;
    }
  },
  configureServer(server) {
    server.middlewares.use("/api/auth", (req, res) =>
      runApiHandler(req, res, "./api/auth.js")
    );

    server.middlewares.use("/api/video-url", (req, res) =>
      runApiHandler(req, res, "./api/video-url.js")
    );
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), vercelApiDevPlugin()],
})
