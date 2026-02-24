import { z } from 'zod/v4';

export const createAccountBodySchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z
    .string()
    .min(8)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
      {
        error:
          'Password must have at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character',
      },
    ),
  document: z.string().transform((value) => value.replace(/\D/g, '')),
  avatarUrl: z.url().optional(),
});

export type CreateAccountBodySchema = z.infer<typeof createAccountBodySchema>;

export const createAccountResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  document: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date().nullable(),
});

export type CreateAccountResponseSchema = z.infer<
  typeof createAccountResponseSchema
>;
