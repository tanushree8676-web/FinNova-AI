import Redis from "ioredis";

declare global {
  // eslint-disable-next-line no-var
  var redisClient: Redis | undefined;
  // eslint-disable-next-line no-var
  var redisSubscriber: Redis | undefined;
}

const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";

export const redisClient = global.redisClient ?? new Redis(redisUrl);
export const redisSubscriber = global.redisSubscriber ?? new Redis(redisUrl);

if (process.env.NODE_ENV !== "production") {
  global.redisClient = redisClient;
  global.redisSubscriber = redisSubscriber;
}

export async function publishNotification(channel: string, payload: string) {
  await redisClient.publish(channel, payload);
}

export async function subscribeNotifications(channel: string, callback: (message: string) => void) {
  await redisSubscriber.subscribe(channel);
  redisSubscriber.on("message", (_, message) => callback(message));
}
