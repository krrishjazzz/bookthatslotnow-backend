export interface SignupInput {
  name: string;
  email?: string;
  phone?: string;
  password: string;
  city: string;
}

export interface LoginInput {
  email?: string;
  phone?: string;
  password: string;
}
