// src/models/user.interface.ts

import { Street } from "./adress.interface";

// enum אמיתי של ערכי roles
export enum UserRole {
  Admin = 'admin',
  User = 'user',
  Moderator = 'moderator',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  address? :Street
}
