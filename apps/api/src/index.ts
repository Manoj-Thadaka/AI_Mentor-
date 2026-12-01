import { createApp } from "./app";
import { env } from "./config/env";
import { closePool } from "./db/pool";

const app = createApp();
const server = app.listen(env.port, () => {
  console.log(`[api] listening on http://localhost:${env.port}`);
});

function shutdown(): void {
  server.close(() => {
    void closePool().finally(() => process.exit(0));
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
