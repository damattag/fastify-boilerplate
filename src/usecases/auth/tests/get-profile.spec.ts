import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetProfileUseCase } from '../get-profile';
import { UnauthorizedException } from '@/exceptions';

describe('GetProfileUseCase', () => {
  let sut: GetProfileUseCase;
  const mockUserRepository = {
    create: vi.fn(),
    findByEmail: vi.fn(),
    findById: vi.fn(),
    findByDocument: vi.fn(),
    updatePassword: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    sut = new GetProfileUseCase(mockUserRepository as any);
  });

  it('should throw UnauthorizedException when userId is empty', async () => {
    await expect(sut.execute({ userId: '' })).rejects.toBeInstanceOf(
      UnauthorizedException,
    );

    expect(mockUserRepository.findById).not.toHaveBeenCalled();
  });

  it('should throw UnauthorizedException when user is not found', async () => {
    mockUserRepository.findById.mockResolvedValueOnce(null);

    await expect(
      sut.execute({ userId: 'non-existent-id' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should return the user when found', async () => {
    const user = { id: 'user-1', name: 'John Doe', email: 'john@example.com' };

    mockUserRepository.findById.mockResolvedValueOnce(user);

    const result = await sut.execute({ userId: 'user-1' });

    expect(result).toEqual(user);
    expect(mockUserRepository.findById).toHaveBeenCalledWith({ id: 'user-1' });
  });
});
