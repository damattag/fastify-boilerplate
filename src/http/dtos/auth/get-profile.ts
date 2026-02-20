import { z } from 'zod/v4';

export const getProfileResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  avatarUrl: z.url().nullable(),
  createdAt: z.iso.datetime(),
});
