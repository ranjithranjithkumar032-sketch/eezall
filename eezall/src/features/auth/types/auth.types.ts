
export type RegisterRole =
  | 'RENTER'
  | 'OWNER'
  | 'DELIVERY_PARTNER';

export interface RegisterFormData {
  fullName: string;
  email: string;
  address: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterRequest {
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  phone_number: string;
  password: string;
  password_confirm: string;
  initial_role: RegisterRole;
}

export interface RegisterResponse {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  is_email_verified: boolean;
  is_phone_verified: boolean;
  roles: AuthRole[];
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthRole {
  id: number;
  role: RegisterRole;
  is_active: boolean;
  assigned_at?: string;
}

export interface AuthUser {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  phone_number?: string;
  roles: AuthRole[];
  owner_profile?: unknown;
  renter_profile?: unknown;
}
