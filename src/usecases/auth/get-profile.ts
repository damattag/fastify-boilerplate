import type { UserRepository } from '@/database/repositories';
import { UnauthorizedException } from '@/exceptions';

interface GetProfileRequest {
  userId: string;
}

export class GetProfileUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute({ userId }: GetProfileRequest) {
    if (!userId || typeof userId !== 'string') {
      throw new UnauthorizedException({
        message: 'Invalid token',
        data: { userId },
      });
    }

    const user = await this.userRepository.findById({ id: userId });

    if (!user) {
      throw new UnauthorizedException({
        message: 'Invalid token',
        data: { userId },
      });
    }

    return user;
  }
}
