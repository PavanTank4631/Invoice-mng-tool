import { describe, it, expect } from 'vitest';
import authReducer, { logout, clearError, setCredentials } from '../../store/authSlice';
import type { AuthState } from '../../types';

const baseState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

describe('authSlice reducers', () => {
  it('logout clears all auth state', () => {
    const loggedIn: AuthState = {
      ...baseState,
      user: { id: '1', email: 'a@b.com', role: 'Admin', permissions: [], createdAt: 0 },
      token: 'tok',
      isAuthenticated: true,
    };
    const next = authReducer(loggedIn, logout());
    expect(next.isAuthenticated).toBe(false);
    expect(next.user).toBeNull();
    expect(next.token).toBeNull();
  });

  it('clearError sets error to null', () => {
    const withError: AuthState = { ...baseState, error: 'Something failed' };
    const next = authReducer(withError, clearError());
    expect(next.error).toBeNull();
  });

  it('setCredentials stores user and token', () => {
    const user = {
      id: '1',
      email: 'a@b.com',
      role: 'Viewer' as const,
      permissions: [],
      createdAt: 0,
    };
    const next = authReducer(baseState, setCredentials({ token: 'abc', user }));
    expect(next.token).toBe('abc');
    expect(next.user).toEqual(user);
    expect(next.isAuthenticated).toBe(true);
  });
});
