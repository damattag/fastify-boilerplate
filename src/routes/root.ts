import { FastifyInstance } from 'fastify';

export default async function rootRoutes(fastify: FastifyInstance) {
  fastify.get('/', async () => {
    return { message: 'Welcome to Fastify Boilerplate 🚀' };
  });
}
