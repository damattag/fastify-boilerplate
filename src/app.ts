import Fastify, { FastifyInstance } from 'fastify';
import fastifyEnv from '@fastify/env';
import { envOptions } from './config/index.js';
import cors from './plugins/cors.js';
import sensible from './plugins/sensible.js';
import healthRoutes from './routes/health.js';
import rootRoutes from './routes/root.js';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      transport:
        process.env.NODE_ENV !== 'production'
          ? {
              target: 'pino-pretty',
              options: {
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname',
              },
            }
          : undefined,
    },
  });

  // Config
  await app.register(fastifyEnv, envOptions);

  // Plugins
  await app.register(cors);
  await app.register(sensible);

  // Routes
  await app.register(rootRoutes);
  await app.register(healthRoutes);

  return app;
}
