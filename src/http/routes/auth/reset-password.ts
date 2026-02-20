import {
  resetPasswordBodySchema,
  resetPasswordResponseSchema,
} from '@/http/dtos';
import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import z from 'zod';
import { resetPasswordUseCaseBuilder } from '@/usecases/@builder/auth';

export async function resetPasswordRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().patch(
    '/password/reset',
    {
      schema: {
        summary: 'Reset password',
        tags: ['Auth'],
        body: resetPasswordBodySchema,
        response: {
          204: resetPasswordResponseSchema,
          404: z.null(),
        },
      },
    },
    async (req, reply) => {
      const { code, password } = req.body;

      const resetPasswordUseCase = resetPasswordUseCaseBuilder();

      await resetPasswordUseCase.execute({
        code,
        password,
      });

      return reply.status(204);
    },
  );
}
