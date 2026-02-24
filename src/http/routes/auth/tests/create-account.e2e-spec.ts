import { faker } from '@faker-js/faker';
import request from 'supertest';
import { app } from '@/http/app';

describe('Create Account (e2e)', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to create an account', async () => {
    const response = await request(app.server).post('/v1/users').send({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      password: 'Str0ngPassw0d123@',
      document: '73663570061',
    });

    expect(response.statusCode).toBe(201);
  });
});
