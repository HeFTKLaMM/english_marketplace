export type User = {
  id: string;
  email: string;
  username: string;
  avatarUrl: string | null;
  balanceAvailable: number;
  balanceFrozen: number;
  isAdmin: boolean;
  createdAt: string;
};

export type AuthResponse = {
  accessToken: string;
  user: User;
};
