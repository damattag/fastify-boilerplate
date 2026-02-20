import { FastifyInstance } from 'fastify';
import fastifyCors from '@fastify/cors';
import fp from 'fastify-plugin';

async function cors(fastify: FastifyInstance) {
  await fastify.register(fastifyCors, {
    origin: true,
  });
}

export default fp(cors, { name: 'cors' });
