import 'fastify';

declare module 'fastify' {
  interface FastifyReply {
    setRefreshToken(userId: string): void;
    verifyRefreshToken(token: string): Promise<{ sub: string }>;
  }

  interface FastifyRequest {
    getCurrentUserId(): Promise<string>;
  }
}
