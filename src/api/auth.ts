import { api } from './client';

export interface LoginResponse {
  token: string;
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post('/login', { username, password });

  return data.data;
}

export async function register(payload) {
  const { data } = await api.post('/register',  payload );
  return data;
}

export async function logout() {
  const { data } = await api.post('/logout');
  return data;
}

export async function getProfile() {
  const {data} = await api.get("/profile");
  return data.data;
}