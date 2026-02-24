import { app } from "@/http/app";
import request from "supertest";

describe('Create Account (e2e)', () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should be able to create an account', async () => {
    const response = await request(app.server)
      .post('/v1/users')
      .send({
        name: 'John Doe',
        email: 'john.doe@example.com',
        password: 'Str0ngPassword123!',
        document: '45258173801',
      });


    expect(response.statusCode).toBe(201);
  });
});