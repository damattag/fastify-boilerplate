import { z } from 'zod/v4';

export const authenticateWithPasswordBodySchema = z.object({
  email: z.email(),
  password: z.string(),
});

export const authenticateWithPasswordResponseSchema = z.object({
  token: z.string(),
});
