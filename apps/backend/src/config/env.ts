import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum([
    "development",
    "production",
    "test",
  ]),

  PORT: z.coerce.number().default(3000),

  DATABASE_URL: z.string().url(),

  JWT_ACCESS_SECRET: z.string().min(32),

  JWT_REFRESH_SECRET: z.string().min(32),

  ACCESS_TOKEN_EXPIRES: z.string(),

  REFRESH_TOKEN_EXPIRES: z.string(),
});

const result = envSchema.safeParse(process.env);

// 引入日志记录器
import logger from "./logger.js";

if (!result.success) {
  logger.error("❌ Environment variables validation failed");

  logger.error(result.error.format());

  process.exit(1);
}

export const env = result.data;