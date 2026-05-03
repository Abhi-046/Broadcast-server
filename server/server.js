import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import { ENV } from "./config/env.js";
import { initSockets } from "./sockets/index.js";
import { logger } from "./utils/logger.js";

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

initSockets(io);

server.listen(ENV.PORT, () => {
  logger.info(`Server running on port ${ENV.PORT}`);
});

// graceful shutdown
process.on("SIGINT", () => {
  logger.info("Shutting down...");
  process.exit();
});