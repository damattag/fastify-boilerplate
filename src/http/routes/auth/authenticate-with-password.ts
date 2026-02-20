import {
  authenticateWithPasswordBodySchema,
  authenticateWithPasswordResponseSchema,
} from '@/http/dtos';
import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { authenticateWithPasswordUseCaseBuilder } from '@/usecases/@builder/auth';

export async function authenticateWithPasswordRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/sessions',
    {
      schema: {
        tags: ['Auth'],
        summary: 'Authenticate with password',
        body: authenticateWithPasswordBodySchema,
        response: {
          201: authenticateWithPasswordResponseSchema,
        },
      },
    },
    async (req, reply) => {
      const { email, password } = req.body;

      const authenticateWithPasswordUseCase =
        authenticateWithPasswordUseCaseBuilder();

      const { user } = await authenticateWithPasswordUseCase.execute({
        email,
        password,
      });

      const token = await reply.jwtSign(
        {
          sub: user.id,
        },
        { expiresIn: '1h' },
      );

      reply.setRefreshToken(user.id);

      return reply.status(201).send({
        token,
      });
    },
  );
}
