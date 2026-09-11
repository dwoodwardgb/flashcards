import gracefulShutdown from "http-graceful-shutdown";

import { startServer } from "./dist/server/entry.mjs";

const server = startServer();

gracefulShutdown(server.server.server, {
  signals: "SIGINT SIGTERM",
  timeout: 10_000,
  onShutdown: (signal) => {
    console.log(`Cleanup initiated by ${signal}`);
    try {
      globalThis.__app?.close();
    } catch (e) {
      console.error(e);
    }
  },
  finally: () => {
    console.log("Server gracefully shut down.");
  },
});
