const rateMap = new Map();

export const rateLimit = (socket, next) => {
  const now = Date.now();
  const userId = socket.id;

  if (!rateMap.has(userId)) {
    rateMap.set(userId, []);
  }

  const timestamps = rateMap.get(userId).filter(t => now - t < 1000);

  if (timestamps.length > 5) {
    return next(new Error("Rate limit exceeded"));
  }

  timestamps.push(now);
  rateMap.set(userId, timestamps);

  next();
};