import Redis from "ioredis";
import { ENV } from "./env.js";

export const pub = new Redis(ENV.REDIS_URL);
export const sub = new Redis(ENV.REDIS_URL);

pub.on("error", (err) => console.error("Redis Pub Error", err));
sub.on("error", (err) => console.error("Redis Sub Error", err));