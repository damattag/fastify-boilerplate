import { z } from 'zod/v4';

export const resetPasswordBodySchema = z.object({
  code: z.string().describe("User's reset password code"),
  password: z.string().describe("User's new password"),
});

export const resetPasswordResponseSchema = z.null();
