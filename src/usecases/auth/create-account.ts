import type { createAccountBodySchema } from '@/http/dtos';
import { hash } from 'bcryptjs';
import type { z } from 'zod';
import type { UserRepository } from '@/database/repositories';
import { BadRequestException, ConflictException } from '@/exceptions';
import { validateCpf } from '@/utils';

type CreateAccountRequest = z.infer<typeof createAccountBodySchema>;

export class CreateAccountUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute({
    name,
    email,
    password,
    avatarUrl,
    document,
  }: CreateAccountRequest) {
    if (!validateCpf(document)) {
      throw new BadRequestException({
        message: 'Invalid document',
        data: { document },
      });
    }

    const userAlreadyExists = await this.userRepository.findByEmail({ email });

    if (userAlreadyExists) {
      throw new ConflictException({
        message: 'User already exists with this email',
        data: { email },
      });
    }

    const userDocumentAlreadyExists = await this.userRepository.findByDocument({
      document,
    });

    if (userDocumentAlreadyExists) {
      throw new ConflictException({
        message: 'User already exists with this document',
        data: { document },
      });
    }

    const hashedPassword = await hash(password, 6);

    const user = await this.userRepository.create({
      name,
      email,
      password: hashedPassword,
      avatarUrl,
      document,
    });

    return user;
  }
}
