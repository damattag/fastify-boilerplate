import { z } from 'zod/v4';

export const refreshBodySchema = z.object({
  refreshToken: z.string().describe("User's refresh token"),
});

export const refreshResponseSchema = z.object({
  accessToken: z.string().describe("User's access token"),
});
