import { faker } from '@faker-js/faker';
import { hash } from 'bcryptjs';
import { FastifyInstance } from 'fastify';
import request from 'supertest';
import { db } from '@/database/prisma';

export async function createAndAuthenticateUser(app: FastifyInstance) {
  const email = faker.internet.email();
  const password = faker.internet.password();

  await db.user.create({
    data: {
      name: faker.person.fullName(),
      email,
      password: await hash(password, 6),
      document: faker.string.numeric(11),
    },
  });

  const authResponse = await request(app.server).post('/v1/sessions').send({
    email,
    password,
  });

  const { token } = authResponse.body;

  return { token };
}
