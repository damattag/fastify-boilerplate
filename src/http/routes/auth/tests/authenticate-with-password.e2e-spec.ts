import request from 'supertest';
import { app } from '@/http/app';

describe('Authenticate with Password (e2e)', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to authenticate', async () => {
    await request(app.server).post('/v1/users').send({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'Str0ngPassword123!',
      document: '45258173801',
    });

    const response = await request(app.server).post('/v1/sessions').send({
      email: 'john.doe@example.com',
      password: 'Str0ngPassword123!',
    });

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('token');
  });

  it('should not be able to authenticate with wrong password', async () => {
    await request(app.server).post('/v1/users').send({
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      password: 'Str0ngPassword123!',
      document: '41913735870',
    });

    const response = await request(app.server).post('/v1/sessions').send({
      email: 'jane.doe@example.com',
      password: 'wrong_password',
    });

    expect(response.statusCode).toBe(401);
  });
});
