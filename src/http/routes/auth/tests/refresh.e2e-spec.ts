import request from 'supertest';
import { app } from '@/http/app';

describe('Refresh Token (e2e)', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to refresh token', async () => {
    await request(app.server).post('/v1/users').send({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'Str0ngPassword123!',
      document: '45258173801',
    });

    const authResponse = await request(app.server).post('/v1/sessions').send({
      email: 'john.doe@example.com',
      password: 'Str0ngPassword123!',
    });

    const cookies = authResponse.get('Set-Cookie');
    const refreshTokenCookie = cookies?.find((cookie) =>
      cookie.startsWith('refreshToken='),
    );
    const refreshToken = refreshTokenCookie?.split(';')[0].split('=')[1];

    const response = await request(app.server)
      .post('/v1/sessions/refresh')
      .send({ refreshToken })
      .set('Authorization', `Bearer ${authResponse.body.token}`);

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('accessToken');
  });
});
