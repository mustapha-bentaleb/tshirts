export type TShirtOwner = {
  id?: number;
  username: string;
  email?: string;
};

export type TShirt = {
  id: number;
  owner: TShirtOwner | null;

  likesCount: number;
  likedByCurrentUser: boolean;

  mainColor: string | null;
  secondColor: string | null;
  collarColor: string | null;
  insideColor: string | null;

  pattern: string | null;
  number: string | null;
  name: string | null;
  nameNumberColor: string | null;

  textFont: string | null;
  sponsorFont: string | null;

  sponsor: string | null;
  sponsorColor: string | null;

  brand: string | null;

  logo: string | null;
  logoPosition: string | null;
};
