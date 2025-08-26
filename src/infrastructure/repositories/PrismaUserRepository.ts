import { prisma } from '../db/prisma';
import type { UserRepository } from '../../domain/user/repositories/UserRepository';
import type { User } from '../../domain/user/User';

const userSelect = {
  id: true,
  email: true,
  name: true,
  passwordHash: true,
  createdAt: true,
  updatedAt: true,
} as const;

export class PrismaUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
      select: userSelect,
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
      select: userSelect,
    });
  }

  async create(data: { email: string; name?: string | null; passwordHash: string }): Promise<User> {
    return prisma.user.create({
      data,
      select: userSelect,
    });
  }

  async list({ limit, offset }: { limit: number; offset: number }): Promise<User[]> {
    return prisma.user.findMany({
      take: limit,
      skip: offset,
      orderBy: { createdAt: 'desc' },
      select: userSelect,
    });
  }
}
