import { publishMessage } from "../services/message.service.js";
import { logger } from "../utils/logger.js";

export const handleConnection = (io, socket) => {
  logger.info("Client connected", { id: socket.id });

  socket.on("message", async (data) => {
    const payload = {
      user: socket.user.username,
      text: data.text,
      time: Date.now(),
    };

    await publishMessage(payload);
  });

  socket.on("disconnect", () => {
    logger.info("Client disconnected", { id: socket.id });
  });
};