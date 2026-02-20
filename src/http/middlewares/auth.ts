import type { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';
import { UnauthorizedException } from '@/exceptions';

export const authMiddleware = fastifyPlugin(async (app: FastifyInstance) => {
  app.addHook('preHandler', async (request) => {
    request.getCurrentUserId = async () => {
      try {
        const payload = (await request.jwtVerify()) as { sub: string };

        return payload.sub;
      } catch (err) {
        if (err instanceof Error) {
          throw new UnauthorizedException({
            message: err.message,
            data: err,
          });
        }

        throw new UnauthorizedException({
          message: 'Invalid token',
          data: err,
        });
      }
    };
  });
});
