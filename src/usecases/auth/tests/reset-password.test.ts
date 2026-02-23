import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ResetPasswordUseCase } from '../reset-password';
import { UnauthorizedException } from '@/exceptions';

describe('ResetPasswordUseCase', () => {
  let sut: ResetPasswordUseCase;
  const mockTokenRepository = {
    create: vi.fn(),
    findByUserIdAndType: vi.fn(),
    findById: vi.fn(),
    delete: vi.fn(),
  };

  const mockUserRepository = {
    create: vi.fn(),
    findByEmail: vi.fn(),
    findById: vi.fn(),
    findByDocument: vi.fn(),
    updatePassword: vi.fn(),
  };

  const mockEmailService = {
    sendMail: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    sut = new ResetPasswordUseCase(
      mockTokenRepository as any,
      mockUserRepository as any,
      mockEmailService as any,
    );
  });

  it('should throw UnauthorizedException when token is not found', async () => {
    mockTokenRepository.findById.mockResolvedValueOnce(null);

    await expect(
      sut.execute({ code: 'invalid-code', password: 'new-pass' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);

    expect(mockUserRepository.updatePassword).not.toHaveBeenCalled();
  });

  it('should throw UnauthorizedException when user update returns null', async () => {
    mockTokenRepository.findById.mockResolvedValueOnce({
      id: 'token-1',
      userId: 'user-1',
    });
    mockUserRepository.updatePassword.mockResolvedValueOnce(null);

    await expect(
      sut.execute({ code: 'token-1', password: 'new-pass' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);

    expect(mockEmailService.sendMail).not.toHaveBeenCalled();
  });

  it('should update password, send confirmation email, and delete token', async () => {
    const user = { id: 'user-1', email: 'john@example.com' };

    mockTokenRepository.findById.mockResolvedValueOnce({
      id: 'token-1',
      userId: 'user-1',
    });
    mockUserRepository.updatePassword.mockResolvedValueOnce(user);

    await sut.execute({ code: 'token-1', password: 'new-pass' });

    expect(mockUserRepository.updatePassword).toHaveBeenCalledWith({
      id: 'user-1',
      password: 'new-pass',
    });

    expect(mockEmailService.sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'john@example.com',
        subject: 'Sua senha foi alterada',
      }),
    );

    expect(mockTokenRepository.delete).toHaveBeenCalledWith({ id: 'token-1' });
  });
});
