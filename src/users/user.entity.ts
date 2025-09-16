export class User {
  id: number;
  email: string;
  password: string;
  name: string;
  googleId?: string;
  instagramId?: string;
  createdAt: Date;
  updatedAt: Date;
}