import type { User } from '../User';

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: { email: string; name?: string | null; passwordHash: string }): Promise<User>;
  list(params: { limit: number; offset: number }): Promise<User[]>;
}
