import { describe, it, expect, vi, beforeEach } from 'vitest';
import jwt from 'jsonwebtoken';
import { RefreshUseCase } from '../refresh';
import { UnauthorizedException } from '@/exceptions';

const makeRefreshToken = (sub: string) =>
  jwt.sign({ sub }, 'test-secret', { expiresIn: '7d' });

describe('RefreshUseCase', () => {
  let sut: RefreshUseCase;
  const mockUserRepository = {
    create: vi.fn(),
    findByEmail: vi.fn(),
    findById: vi.fn(),
    findByDocument: vi.fn(),
    updatePassword: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    sut = new RefreshUseCase(mockUserRepository as any);
  });

  it('should throw UnauthorizedException when token cannot be decoded', async () => {
    await expect(
      sut.execute({ refreshToken: 'invalid-token', userId: 'user-1' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);

    expect(mockUserRepository.findById).not.toHaveBeenCalled();
  });

  it('should throw UnauthorizedException when token sub does not match userId', async () => {
    const refreshToken = makeRefreshToken('different-user');

    await expect(
      sut.execute({ refreshToken, userId: 'user-1' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);

    expect(mockUserRepository.findById).not.toHaveBeenCalled();
  });

  it('should throw UnauthorizedException when user is not found', async () => {
    const refreshToken = makeRefreshToken('user-1');

    mockUserRepository.findById.mockResolvedValueOnce(null);

    await expect(
      sut.execute({ refreshToken, userId: 'user-1' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should return the user when token is valid and user exists', async () => {
    const user = { id: 'user-1', name: 'John Doe' };
    const refreshToken = makeRefreshToken('user-1');

    mockUserRepository.findById.mockResolvedValueOnce(user);

    const result = await sut.execute({ refreshToken, userId: 'user-1' });

    expect(result).toEqual(user);
    expect(mockUserRepository.findById).toHaveBeenCalledWith({ id: 'user-1' });
  });
});
