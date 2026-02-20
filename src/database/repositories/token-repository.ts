import type { Prisma, TokenType } from '@/database/generated/prisma/client';
import { db } from '@/database/prisma';

interface FindByUserIdInput {
  userId: string;
  type: TokenType;
}

interface FindByIdInput {
  id: string;
}

interface DeleteInput {
  id: string;
}

export class TokenRepository {
  async create(data: Prisma.TokenUncheckedCreateInput) {
    return db.token.create({ data });
  }

  async findByUserIdAndType(input: FindByUserIdInput) {
    const { userId, type } = input;

    return db.token.findUnique({ where: { userId_type: { userId, type } } });
  }

  async findById(input: FindByIdInput) {
    const { id } = input;

    return db.token.findUnique({ where: { id } });
  }

  async delete(input: DeleteInput) {
    const { id } = input;

    return db.token.delete({ where: { id } });
  }
}

export const tokenRepository = new TokenRepository();
