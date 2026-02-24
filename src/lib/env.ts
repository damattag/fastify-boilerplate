import { z } from 'zod';

import 'dotenv/config';

enum AppEnvironment {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
  TEST = 'test',
}

export const envSchema = z.object({
  SERVER_PORT: z.coerce.number().default(3333),
  NODE_ENV: z.enum(AppEnvironment).default(AppEnvironment.DEVELOPMENT),

  DATABASE_URL: z.string(),

  ACCESS_TOKEN_SECRET: z.string(),
  REFRESH_TOKEN_SECRET: z.string(),

  SMTP_HOST: z.string(),
  SMTP_PORT: z.coerce.number(),
  SMTP_USER: z.string(),
  SMTP_PASSWORD: z.string(),

  COOKIES_SECRET: z.string(),
});

export const env = envSchema.parse(process.env);
