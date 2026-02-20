import type { Prisma } from '@/database/generated/prisma/client';
import { db } from '@/database/prisma';

interface FindByEmailInput {
  email: string;
}

interface FindByIdInput {
  id: string;
}

interface FindByDocumentInput {
  document: string;
}

interface UpdatePasswordInput {
  id: string;
  password: string;
}

export class UserRepository {
  async create(data: Prisma.UserCreateInput) {
    const user = await db.user.create({ data });

    return user;
  }

  async findByEmail(input: FindByEmailInput) {
    const { email } = input;

    const user = await db.user.findUnique({ where: { email } });

    return user;
  }

  async findById(input: FindByIdInput) {
    const { id } = input;

    const user = await db.user.findUnique({ where: { id } });

    return user;
  }

  async findByDocument(input: FindByDocumentInput) {
    const { document } = input;

    const user = await db.user.findUnique({ where: { document } });

    return user;
  }

  async updatePassword(input: UpdatePasswordInput) {
    const { id, password } = input;

    const user = await db.user.update({ where: { id }, data: { password } });

    return user;
  }
}
