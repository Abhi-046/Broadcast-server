import { sub } from "../config/redis.js";
import { handleConnection } from "./handlers.js";
import { verifySocket } from "../middleware/auth.middleware.js";
import { rateLimit } from "../middleware/rateLimit.middleware.js";

export const initSockets = (io) => {
  io.use(verifySocket);
  io.use(rateLimit);

  io.on("connection", (socket) => {
    handleConnection(io, socket);
  });

  sub.subscribe("broadcast");

  sub.on("message", (_, message) => {
    const parsed = JSON.parse(message);
    io.emit("message", parsed);
  });
};