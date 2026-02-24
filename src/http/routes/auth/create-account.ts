 import {
  createAccountBodySchema,
  createAccountResponseSchema,
} from '@/http/dtos';
import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { createAccountUseCaseBuilder } from '@/usecases/@builder/auth';

export async function createAccountRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/users',
    {
      schema: {
        tags: ['Auth'],
        summary: 'Create an new account',
        body: createAccountBodySchema,
        response: {
          201: createAccountResponseSchema,
        },
      },
    },
    async (req, reply) => {
      const { name, email, password, avatarUrl, document } = req.body;

      const createAccountUseCase = createAccountUseCaseBuilder();

      const user = await createAccountUseCase.execute({
        name,
        email,
        password,
        avatarUrl,
        document,
      });

      return reply.status(201).send({
        id: user.id,
        name: user.name,
        email: user.email,
        document: user.document,
        avatarUrl: user.avatarUrl,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      });
    },
  );
}
