import { pub } from "../config/redis.js";

export const publishMessage = async (message) => {
  await pub.publish("broadcast", JSON.stringify(message));
};