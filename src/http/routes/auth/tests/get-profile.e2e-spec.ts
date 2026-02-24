import request from 'supertest';
import { app } from '@/http/app';
import { createAndAuthenticateUser } from '@/utils/test/create-and-authenticate-user';

describe('Get Profile (e2e)', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to get profile', async () => {
    const { token } = await createAndAuthenticateUser(app);

    const response = await request(app.server)
      .get('/v1/profile')
      .set('Authorization', `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual(
      expect.objectContaining({
        email: expect.any(String),
      }),
    );
  });

  it('should not be able to get profile when not authenticated', async () => {
    const response = await request(app.server).get('/v1/profile');

    expect(response.statusCode).toBe(401);
  });
});
