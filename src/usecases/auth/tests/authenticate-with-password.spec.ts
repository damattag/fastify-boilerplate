import { describe, it, expect, vi, beforeEach } from 'vitest';
import { hash } from 'bcryptjs';
import { AuthenticateWithPasswordUseCase } from '../authenticate-with-password';
import { UnauthorizedException } from '@/exceptions/unauthorized';


describe('AuthenticateWithPasswordUseCase', () => {
  let sut: AuthenticateWithPasswordUseCase;
  const mockUserRepository= {
      create: vi.fn(),
      findByEmail: vi.fn(),
      findById: vi.fn(),
      findByDocument: vi.fn(),
      updatePassword: vi.fn(),
    }

  beforeEach(() => {
    vi.clearAllMocks();
    
    sut = new AuthenticateWithPasswordUseCase(mockUserRepository);
  });

  it('should throw UnauthorizedException when user is not found', async () => {
    mockUserRepository.findByEmail.mockResolvedValueOnce(null);

    await expect(
      sut.execute({ email: 'john@example.com', password: 'any' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should throw UnauthorizedException when user has no password (social auth)', async () => {
    mockUserRepository.findByEmail.mockResolvedValueOnce({
      id: 'user-1',
      password: null,
    });

    await expect(
      sut.execute({ email: 'john@example.com', password: 'any' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should throw UnauthorizedException when password does not match', async () => {
    const hashedPassword = await hash('correct-password', 6);

    mockUserRepository.findByEmail.mockResolvedValueOnce({
      id: 'user-1',
      password: hashedPassword,
    });

    await expect(
      sut.execute({ email: 'john@example.com', password: 'wrong-password' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should return the user when credentials are valid', async () => {
    const plainPassword = 'correct-password';
    const hashedPassword = await hash(plainPassword, 6);

    const user = {
      id: 'user-1',
      email: 'john@example.com',
      password: hashedPassword,
    };

    mockUserRepository.findByEmail.mockResolvedValueOnce(user);

    const result = await sut.execute({
      email: 'john@example.com',
      password: plainPassword,
    });

    expect(result).toEqual({ user });
  });
});
