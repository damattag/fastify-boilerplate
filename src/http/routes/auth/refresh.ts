import { refreshBodySchema, refreshResponseSchema } from '@/http/dtos';
import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { refreshUseCaseBuilder } from '@/usecases/@builder/auth';

export async function refreshRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/sessions/refresh',
    {
      schema: {
        summary: 'Refresh token',
        tags: ['Auth'],
        security: [{ bearerAuth: [] }],
        body: refreshBodySchema,
        response: {
          201: refreshResponseSchema,
        },
      },
    },
    async (req, reply) => {
      const { refreshToken } = req.body;

      const userId = await req.getCurrentUserId();

      const refreshUseCase = refreshUseCaseBuilder();

      const user = await refreshUseCase.execute({
        refreshToken,
        userId,
      });

      const accessToken = await reply.jwtSign(
        {
          sub: user.id,
        },
        { expiresIn: '1h' },
      );

      reply.setRefreshToken(user.id);

      return reply.status(201).send({
        accessToken,
      });
    },
  );
}
