/**
 * Staff API Service
 */

import { apiClient } from "./api-client";
import { StaffCreate, StaffResponse } from "./types";

export const staffService = {
  /**
   * Create a new staff member
   */
  async createStaff(staff: StaffCreate): Promise<StaffResponse> {
    return apiClient.post<StaffResponse>("/staffs", staff);
  },

  /**
   * Get all staff members
   */
  async getAllStaff(): Promise<StaffResponse[]> {
    return apiClient.get<StaffResponse[]>("/staffs");
  },

  /**
   * Get staff by ID
   */
  async getStaffById(staffId: string): Promise<StaffResponse> {
    return apiClient.get<StaffResponse>(`/staffs/${staffId}`);
  },

  /**
   * Get staff by user ID
   */
  async getStaffByUserId(userId: string): Promise<StaffResponse> {
    return apiClient.get<StaffResponse>(`/staffs/user/${userId}`);
  },

  /**
   * Update staff member
   */
  async updateStaff(
    staffId: string,
    data: Partial<StaffCreate>
  ): Promise<StaffResponse> {
    return apiClient.put<StaffResponse>(`/staffs/${staffId}`, data);
  },

  /**
   * Delete staff member
   */
  async deleteStaff(staffId: string): Promise<void> {
    return apiClient.delete(`/staffs/${staffId}`);
  },

  /**
   * Get staff by department
   */
  async getStaffByDepartment(department: string): Promise<StaffResponse[]> {
    return apiClient.get<StaffResponse[]>(
      `/staffs/department/${department}`
    );
  },

  /**
   * Search staff
   */
  async searchStaff(query: string): Promise<StaffResponse[]> {
    return apiClient.get<StaffResponse[]>(`/staffs/search?q=${query}`);
  },
};
