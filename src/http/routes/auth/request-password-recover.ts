import {
  requestPasswordRecoverBodySchema,
  requestPasswordRecoverResponseSchema,
} from '@/http/dtos';
import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { requestPasswordRecoverUseCaseBuilder } from '@/usecases/@builder/auth';

export async function requestPasswordRecoverRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/password/recover',
    {
      schema: {
        summary: 'Request password recovery',
        tags: ['Auth'],
        body: requestPasswordRecoverBodySchema,
        response: {
          204: requestPasswordRecoverResponseSchema,
        },
      },
    },
    async (req, reply) => {
      const { email } = req.body;

      const requestPasswordRecoverUseCase =
        requestPasswordRecoverUseCaseBuilder();

      await requestPasswordRecoverUseCase.execute({
        email,
      });

      return reply.status(204);
    },
  );
}
