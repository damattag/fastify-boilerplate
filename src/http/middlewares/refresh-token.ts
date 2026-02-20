import fastifyPlugin from 'fastify-plugin';
import jwt from 'jsonwebtoken';
import { UnauthorizedException } from '@/exceptions';
import { env } from '@/lib/env';

export const refreshTokenMiddleware = fastifyPlugin(async (app) => {
  app.addHook('preHandler', async (_req, reply) => {
    reply.setRefreshToken = (userId: string) => {
      const refresh = jwt.sign({ sub: userId }, env.REFRESH_TOKEN_SECRET, {
        expiresIn: '7d',
      });

      reply.setCookie('refreshToken', refresh, {
        path: '/',
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });
    };
  });

  app.addHook('preHandler', async (_req, reply) => {
    reply.verifyRefreshToken = async (token: string) => {
      try {
        const { sub } = jwt.verify(token, env.REFRESH_TOKEN_SECRET) as {
          sub: string;
        };

        return { sub };
      } catch (_err) {
        throw new UnauthorizedException({
          message: 'Invalid refresh token',
        });
      }
    };
  });
});
