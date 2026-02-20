import type { requestPasswordRecoverBodySchema } from '@/http/dtos';
import type { z } from 'zod/v4';
import type { TokenRepository, UserRepository } from '@/database/repositories';
import type { EmailService } from '@/services/email';

type RequestPasswordRecoverRequest = z.infer<
  typeof requestPasswordRecoverBodySchema
>;

export class RequestPasswordRecoverUseCase {
  constructor(
    private readonly tokenRepository: TokenRepository,
    private readonly userRepository: UserRepository,
    private readonly emailService: EmailService,
  ) {}

  async execute({ email }: RequestPasswordRecoverRequest) {
    const user = await this.userRepository.findByEmail({ email });

    if (!user) {
      return;
    }

    const now = new Date();
    const ONE_MINUTE_IN_MS = 60 * 1000;
    const expiresAt = new Date(now.getTime() + ONE_MINUTE_IN_MS * 15);

    const { id: code } = await this.tokenRepository.create({
      userId: user.id,
      type: 'RESET_PASSWORD',
      expiresAt,
    });

    await this.emailService.sendMail({
      to: user.email,
      subject: 'Recuperar senha',
      html: `<p>Seu código de recuperação é: ${code}</p> <p>Este código expira em 15 minutos.</p>`,
    });
  }
}
