/**
 * Authentication Context
 * Manages global auth state and provides auth functions
 */

import React, { createContext, useContext, useEffect, useState } from "react";
import { apiClient, authService, CurrentUserOut } from "../lib/services";

export interface AuthContextType {
  user: CurrentUserOut | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;

  // Auth functions
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
  checkAuth: () => Promise<void>;

  // Token management
  setTokens: (accessToken: string, refreshToken: string) => Promise<void>;
  getTokens: () => Promise<{
    accessToken: string;
    refreshToken: string;
  } | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<CurrentUserOut | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize auth on app load
  useEffect(() => {
    initializeAuth();
  }, []);

  async function initializeAuth() {
    try {
      setIsLoading(true);
      setError(null);

      // Initialize API client with stored tokens
      await apiClient.initialize();

      // Try to get current user
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (err) {
      // No valid session, clear tokens
      await apiClient.clearTokens();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }

  async function login(email: string, password: string) {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.login({
        email,
        password,
      });

      // Store tokens
      await apiClient.setTokens(response.access_token, response.refresh_token);

      // Get current user
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (err: any) {
      const errorMsg = err.message || "Login failed";
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }

  async function logout() {
    try {
      setIsLoading(true);
      await authService.logout();
      setUser(null);
      setError(null);
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setIsLoading(false);
    }
  }

  async function refreshAuth() {
    try {
      const tokens = await apiClient.getStoredTokens();
      if (!tokens) {
        throw new Error("No refresh token available");
      }

      const response = await authService.refresh({
        refresh_token: tokens.refreshToken,
      });

      await apiClient.setTokens(response.access_token, response.refresh_token);

      // Update user info
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (err) {
      await logout();
      throw err;
    }
  }

  async function checkAuth() {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (err) {
      setUser(null);
    }
  }

  async function setTokens(accessToken: string, refreshToken: string) {
    await apiClient.setTokens(accessToken, refreshToken);
  }

  async function getTokens() {
    return apiClient.getStoredTokens();
  }

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    error,
    login,
    logout,
    refreshAuth,
    checkAuth,
    setTokens,
    getTokens,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to use auth context
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
