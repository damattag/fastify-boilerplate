import type { refreshBodySchema } from '@/http/dtos';
import jwt from 'jsonwebtoken';
import type { z } from 'zod';
import type { UserRepository } from '@/database/repositories';
import { UnauthorizedException } from '@/exceptions';

type RefreshRequest = z.infer<typeof refreshBodySchema> & {
  userId: string;
};

export class RefreshUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute({ refreshToken, userId }: RefreshRequest) {
    const payload = jwt.decode(refreshToken) as { sub: string } | null;

    if (!payload || payload.sub !== userId) {
      throw new UnauthorizedException({
        message: 'Invalid token',
      });
    }

    const user = await this.userRepository.findById({ id: userId });

    if (!user) {
      throw new UnauthorizedException({
        message: 'Invalid token',
      });
    }

    return user;
  }
}
