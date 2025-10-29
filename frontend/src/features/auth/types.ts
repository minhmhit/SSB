export type UserRole = "admin" | "driver" | "student";

export interface AuthUser {
  id: string | number;
  name?: string;
  email?: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}


