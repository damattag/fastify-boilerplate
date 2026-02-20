import type { resetPasswordBodySchema } from '@/http/dtos';
import type { z } from 'zod';
import type { TokenRepository, UserRepository } from '@/database/repositories';
import { UnauthorizedException } from '@/exceptions';
import type { EmailService } from '@/services/email';

type ResetPasswordRequest = z.infer<typeof resetPasswordBodySchema>;

export class ResetPasswordUseCase {
  constructor(
    private readonly tokenRepository: TokenRepository,
    private readonly userRepository: UserRepository,
    private readonly emailService: EmailService,
  ) {}

  async execute({ code, password }: ResetPasswordRequest) {
    const token = await this.tokenRepository.findById({ id: code });

    if (!token) {
      throw new UnauthorizedException({
        message: 'Invalid token',
        data: { code },
      });
    }

    const user = await this.userRepository.updatePassword({
      id: token.userId,
      password,
    });

    if (!user) {
      throw new UnauthorizedException({
        message: 'Invalid token',
        data: { code },
      });
    }

    await this.emailService.sendMail({
      to: user.email,
      subject: 'Sua senha foi alterada',
      html: `<p>Sua senha foi alterada com sucesso, se você não solicitou essa alteração, entre em contato com o suporte.</p>`,
    });

    await this.tokenRepository.delete({ id: code });
  }
}
