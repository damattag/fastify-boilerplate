import {
  TokenRepository,
  UserRepository,
} from '@/database/repositories';
import { EmailService } from '@/services/email';
import { AuthenticateWithPasswordUseCase } from '@/usecases/auth/authenticate-with-password';
import { CreateAccountUseCase } from '@/usecases/auth/create-account';
import { GetProfileUseCase } from '@/usecases/auth/get-profile';
import { RefreshUseCase } from '@/usecases/auth/refresh';
import { RequestPasswordRecoverUseCase } from '@/usecases/auth/request-password-recover';
import { ResetPasswordUseCase } from '@/usecases/auth/reset-password';

export function resetPasswordUseCaseBuilder() {
  const tokenRepository = new TokenRepository();
  const userRepository = new UserRepository();
  const emailService = new EmailService();

  return new ResetPasswordUseCase(
    tokenRepository,
    userRepository,
    emailService,
  );
}

export function authenticateWithPasswordUseCaseBuilder() {
  const userRepository = new UserRepository();

  return new AuthenticateWithPasswordUseCase(userRepository);
}


export function getProfileUseCaseBuilder() {
  const userRepository = new UserRepository();

  return new GetProfileUseCase(userRepository);
}

export function refreshUseCaseBuilder() {
  const userRepository = new UserRepository();

  return new RefreshUseCase(userRepository);
}

export function requestPasswordRecoverUseCaseBuilder() {
  const tokenRepository = new TokenRepository();
  const userRepository = new UserRepository();
  const emailService = new EmailService();

  return new RequestPasswordRecoverUseCase(
    tokenRepository,
    userRepository,
    emailService,
  );
}

export function createAccountUseCaseBuilder() {
  const userRepository = new UserRepository();

  return new CreateAccountUseCase(userRepository);
}
