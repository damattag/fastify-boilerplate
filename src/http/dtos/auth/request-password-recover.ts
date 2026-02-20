import { z } from 'zod/v4';

export const requestPasswordRecoverBodySchema = z.object({
  email: z.email().describe("User's email"),
});

export const requestPasswordRecoverResponseSchema = z.null();
