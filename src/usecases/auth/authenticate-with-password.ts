import type { authenticateWithPasswordBodySchema } from '@/http/dtos';
import { compare } from 'bcryptjs';
import type { z } from 'zod';
import type { UserRepository } from '@/database/repositories';
import { UnauthorizedException } from '@/exceptions/unauthorized';

type AuthenticateWithPasswordRequest = z.infer<
  typeof authenticateWithPasswordBodySchema
>;

export class AuthenticateWithPasswordUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute({ email, password }: AuthenticateWithPasswordRequest) {
    const user = await this.userRepository.findByEmail({ email });

    if (!user) {
      throw new UnauthorizedException({
        message: 'Invalid credentials',
      });
    }

    if (!user.password) {
      throw new UnauthorizedException({
        message: 'Do social authentication',
      });
    }

    const isPasswordValid = await compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException({
        message: 'Invalid credentials',
      });
    }

    return {
      user,
    };
  }
}
