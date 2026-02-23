import { describe, it, expect, vi, beforeEach } from 'vitest';
import { RequestPasswordRecoverUseCase } from '../request-password-recover';

describe('RequestPasswordRecoverUseCase', () => {
  let sut: RequestPasswordRecoverUseCase;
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
    sut = new RequestPasswordRecoverUseCase(
      mockTokenRepository as any,
      mockUserRepository as any,
      mockEmailService as any,
    );
  });

  it('should return silently when user is not found', async () => {
    mockUserRepository.findByEmail.mockResolvedValueOnce(null);

    await expect(
      sut.execute({ email: 'notfound@example.com' }),
    ).resolves.toBeUndefined();

    expect(mockTokenRepository.create).not.toHaveBeenCalled();
    expect(mockEmailService.sendMail).not.toHaveBeenCalled();
  });

  it('should create a token and send recovery email when user exists', async () => {
    const user = { id: 'user-1', email: 'john@example.com' };

    mockUserRepository.findByEmail.mockResolvedValueOnce(user);
    mockTokenRepository.create.mockResolvedValueOnce({ id: 'token-code-123' });

    await sut.execute({ email: 'john@example.com' });

    expect(mockTokenRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: 'user-1',
        type: 'RESET_PASSWORD',
        expiresAt: expect.any(Date),
      }),
    );

    expect(mockEmailService.sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'john@example.com',
        subject: 'Recuperar senha',
        html: expect.stringContaining('token-code-123'),
      }),
    );
  });

  it('should set token expiration to 15 minutes from now', async () => {
    const user = { id: 'user-1', email: 'john@example.com' };

    mockUserRepository.findByEmail.mockResolvedValueOnce(user);
    mockTokenRepository.create.mockResolvedValueOnce({ id: 'code' });

    const before = Date.now();
    await sut.execute({ email: 'john@example.com' });
    const after = Date.now();

    const createCall = mockTokenRepository.create.mock.calls[0][0];
    const expiresAt = createCall.expiresAt.getTime();
    const FIFTEEN_MIN = 15 * 60 * 1000;

    expect(expiresAt).toBeGreaterThanOrEqual(before + FIFTEEN_MIN);
    expect(expiresAt).toBeLessThanOrEqual(after + FIFTEEN_MIN);
  });
});
