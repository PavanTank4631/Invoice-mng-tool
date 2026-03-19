import axiosInstance from './axiosInstance';
import type { AuthResponse, LoginPayload, SignupPayload, User } from '../types';

export const signup = async (payload: SignupPayload): Promise<AuthResponse> => {
  const { data } = await axiosInstance.post<AuthResponse>('/api/auth/signup', payload);
  return data;
};

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const { data } = await axiosInstance.post<AuthResponse>('/api/auth/login', payload);
  return data;
};

export const getMe = async (): Promise<User> => {
  const { data } = await axiosInstance.get<User>('/api/auth/me');
  return data;
};

export const refreshToken = async (): Promise<AuthResponse> => {
  const { data } = await axiosInstance.post<AuthResponse>('/api/auth/refresh');
  return data;
};
