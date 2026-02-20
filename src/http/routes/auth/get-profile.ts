import { getProfileResponseSchema } from '@/http/dtos';
import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { getProfileUseCaseBuilder } from '@/usecases/@builder/auth';

export async function getProfileRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    '/profile',
    {
      schema: {
        summary: 'Get profile',
        tags: ['Auth'],
        security: [{ bearerAuth: [] }],
        response: {
          200: getProfileResponseSchema,
        },
      },
    },
    async (req, reply) => {
      const userId = await req.getCurrentUserId();

      const getProfileUseCase = getProfileUseCaseBuilder();

      const user = await getProfileUseCase.execute({
        userId,
      });

      return reply.status(200).send({
        id: user.id,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl,
        createdAt: user.createdAt.toISOString(),
      });
    },
  );
}
