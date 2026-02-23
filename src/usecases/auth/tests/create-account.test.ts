import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CreateAccountUseCase } from '../create-account';
import { BadRequestException, ConflictException } from '@/exceptions';

const VALID_CPF = '52998224725';



const makeInput = (overrides = {}) => ({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  avatarUrl: 'https://example.com/avatar.png',
  document: VALID_CPF,
  ...overrides,
});

describe('CreateAccountUseCase', () => {
  let sut: CreateAccountUseCase;
  const mockUserRepository = {
    create: vi.fn(),
    findByEmail: vi.fn(),
    findById: vi.fn(),
    findByDocument: vi.fn(),
    updatePassword: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    sut = new CreateAccountUseCase(mockUserRepository);
  });

  it('should throw BadRequestException when document (CPF) is invalid', async () => {
    await expect(
      sut.execute(makeInput({ document: '00000000000' })),
    ).rejects.toBeInstanceOf(BadRequestException);

    expect(mockUserRepository.findByEmail).not.toHaveBeenCalled();
  });

  it('should throw ConflictException when email already exists', async () => {
    mockUserRepository.findByEmail.mockResolvedValueOnce({ id: 'existing-user' });

    await expect(sut.execute(makeInput())).rejects.toBeInstanceOf(
      ConflictException,
    );

    expect(mockUserRepository.create).not.toHaveBeenCalled();
  });

  it('should throw ConflictException when document already exists', async () => {
    mockUserRepository.findByEmail.mockResolvedValueOnce(null);
    mockUserRepository.findByDocument.mockResolvedValueOnce({
      id: 'existing-user',
    });

    await expect(sut.execute(makeInput())).rejects.toBeInstanceOf(
      ConflictException,
    );

    expect(mockUserRepository.create).not.toHaveBeenCalled();
  });

  it('should hash the password and create the user successfully', async () => {
    const input = makeInput();
    const createdUser = { id: 'new-user', ...input, password: 'hashed' };

    mockUserRepository.findByEmail.mockResolvedValueOnce(null);
    mockUserRepository.findByDocument.mockResolvedValueOnce(null);
    mockUserRepository.create.mockResolvedValueOnce(createdUser);

    const result = await sut.execute(input);

    expect(result).toEqual(createdUser);
    expect(mockUserRepository.create).toHaveBeenCalledOnce();

    const createCall = mockUserRepository.create.mock.calls[0][0];
    expect(createCall.email).toBe(input.email);
    expect(createCall.name).toBe(input.name);
    // Password should be hashed, not plaintext
    expect(createCall.password).not.toBe(input.password);
  });
});
