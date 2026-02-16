import "dotenv/config";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger as honoLogger } from "hono/logger";
import { trpcServer } from "@hono/trpc-server";
import { appRouter } from "./trpc/router";
import { createContext } from "./trpc/context";
import { logger } from "./lib/logger";

const app = new Hono();

// Middleware
app.use(
  "*",
  cors({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    credentials: true,
  })
);
app.use("*", honoLogger());

// Mount tRPC
app.use(
  "/trpc/*",
  trpcServer({
    router: appRouter,
    createContext: (opts, c) => createContext(opts, c),
  })
);

// Health check
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/health", (c) => {
  return c.json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Find an available port starting from the preferred one
async function findPort(preferred: number): Promise<number> {
  const net = await import("node:net");
  return new Promise((resolve) => {
    const server = net.createServer();
    server.listen(preferred, () => {
      server.close(() => resolve(preferred));
    });
    server.on("error", () => {
      resolve(findPort(preferred + 1));
    });
  });
}

// Start server
const preferredPort = parseInt(process.env.PORT || "8000", 10);

findPort(preferredPort).then((port) => {
  serve({ fetch: app.fetch, port }, () => {
    logger.info(`Server running on http://localhost:${port}`);
    if (port !== preferredPort) {
      logger.info(`Port ${preferredPort} was in use, using ${port} instead`);
    }
  });
});
