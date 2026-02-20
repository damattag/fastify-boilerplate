import { FastifyInstance } from 'fastify';
import fastifySensible from '@fastify/sensible';
import fp from 'fastify-plugin';

async function sensible(fastify: FastifyInstance) {
  await fastify.register(fastifySensible);
}

export default fp(sensible, { name: 'sensible' });
