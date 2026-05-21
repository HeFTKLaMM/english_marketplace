import { Listing, User } from '@prisma/client';

export type ListingWithSeller = Listing & {
  seller: Pick<User, 'id' | 'username' | 'avatarUrl'>;
};

export const listingSellerSelect = {
  id: true,
  username: true,
  avatarUrl: true,
} as const;
