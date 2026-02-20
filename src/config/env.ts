import z from "zod";

enum AppEnvironment {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
  TEST = 'test',
}

const envSchema = z.object({
  PORT: z.number().default(3333),
  NODE_ENV: z.enum(AppEnvironment).default(AppEnvironment.DEVELOPMENT),
});

export const env = envSchema.parse(process.env);