/**
 * Users API Service
 */

import { apiClient } from "./api-client";
import { UserCreate, UserResponse } from "./types";

export const userService = {
  /**
   * Create a new user (admin only)
   */
  async createUser(user: UserCreate): Promise<UserResponse> {
    return apiClient.post<UserResponse>("/users", user);
  },

  /**
   * Get all users
   */
  async getAllUsers(): Promise<UserResponse[]> {
    return apiClient.get<UserResponse[]>("/users");
  },

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<UserResponse> {
    return apiClient.get<UserResponse>(`/users/${userId}`);
  },

  /**
   * Update user
   */
  async updateUser(
    userId: string,
    data: Partial<UserCreate>
  ): Promise<UserResponse> {
    return apiClient.put<UserResponse>(`/users/${userId}`, data);
  },

  /**
   * Delete user
   */
  async deleteUser(userId: string): Promise<void> {
    return apiClient.delete(`/users/${userId}`);
  },

  /**
   * Search users by name or email
   */
  async searchUsers(query: string): Promise<UserResponse[]> {
    return apiClient.get<UserResponse[]>(`/users/search?q=${query}`);
  },
};
