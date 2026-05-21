import { User } from '@prisma/client';

export type SafeUser = Omit<User, 'passwordHash'>;

export interface JwtPayload {
  sub: string;
  email: string;
}

export interface AuthResponse {
  accessToken: string;
  user: SafeUser;
}
