import { User } from '@prisma/client';
import { SafeUser } from './auth.types';

export function toSafeUser(user: User): SafeUser {
  const { passwordHash: _, ...safe } = user;
  return safe;
}
