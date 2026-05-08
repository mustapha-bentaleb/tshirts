export type User = {
  id: number;
  username: string;
  email: string;
  isAdmin: boolean;
  profileAvatarIcon: string | null;
  profileAvatarColor: string | null;
  balance: number;
};

export type AuthResponse = {
  token: string;
} & User;
