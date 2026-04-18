/**
 * Authentication API Service
 * Login, token refresh, and current user info
 */

import { apiClient } from "./api-client";
import {
    CurrentUserOut,
    LoginRequest,
    RefreshRequest,
    TokenResponse,
} from "./types";

export const authService = {
  /**
   * Login with username and password
   */
  async login(credentials: LoginRequest): Promise<TokenResponse> {
    return apiClient.post<TokenResponse>("/auth/login", credentials);
  },

  /**
   * Refresh access token
   */
  async refresh(refreshRequest: RefreshRequest): Promise<TokenResponse> {
    return apiClient.post<TokenResponse>("/auth/refresh", refreshRequest);
  },

  /**
   * Get current logged-in user
   */
  async getCurrentUser(): Promise<CurrentUserOut> {
    return apiClient.get<CurrentUserOut>("/auth/me");
  },

  /**
   * Logout (client-side only, server doesn't track sessions)
   */
  async logout(): Promise<void> {
    await apiClient.clearTokens();
  },
};
