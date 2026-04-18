/**
 * Attendance API Service
 */

import { apiClient } from "./api-client";
import {
    AttendanceCreate,
    AttendanceResponse,
    AttendanceSummary,
} from "./types";

export const attendanceService = {
  /**
   * Record attendance
   */
  async recordAttendance(
    data: AttendanceCreate
  ): Promise<AttendanceResponse> {
    return apiClient.post<AttendanceResponse>("/attendance", data);
  },

  /**
   * Get attendance by ID
   */
  async getAttendanceById(attendanceId: string): Promise<AttendanceResponse> {
    return apiClient.get<AttendanceResponse>(`/attendance/${attendanceId}`);
  },

  /**
   * Get all attendance records
   */
  async getAllAttendance(): Promise<AttendanceResponse[]> {
    return apiClient.get<AttendanceResponse[]>("/attendance");
  },

  /**
   * Get attendance for a specific person
   */
  async getPersonAttendance(personId: string): Promise<AttendanceResponse[]> {
    return apiClient.get<AttendanceResponse[]>(
      `/attendance/person/${personId}`
    );
  },

  /**
   * Get attendance summary for a person
   */
  async getAttendanceSummary(personId: string): Promise<AttendanceSummary> {
    return apiClient.get<AttendanceSummary>(
      `/attendance/summary/${personId}`
    );
  },

  /**
   * Get attendance for a date range
   */
  async getAttendanceByDateRange(
    startDate: string,
    endDate: string
  ): Promise<AttendanceResponse[]> {
    return apiClient.get<AttendanceResponse[]>(
      `/attendance/range?start=${startDate}&end=${endDate}`
    );
  },

  /**
   * Update attendance record
   */
  async updateAttendance(
    attendanceId: string,
    data: Partial<AttendanceCreate>
  ): Promise<AttendanceResponse> {
    return apiClient.put<AttendanceResponse>(
      `/attendance/${attendanceId}`,
      data
    );
  },

  /**
   * Delete attendance record
   */
  async deleteAttendance(attendanceId: string): Promise<void> {
    return apiClient.delete(`/attendance/${attendanceId}`);
  },

  /**
   * Get today's attendance
   */
  async getTodayAttendance(): Promise<AttendanceResponse[]> {
    const today = new Date().toISOString().split("T")[0];
    return apiClient.get<AttendanceResponse[]>(
      `/attendance/today?date=${today}`
    );
  },

  /**
   * Check if person already checked in today
   */
  async checkInStatus(personId: string): Promise<{
    checked_in: boolean;
    last_check_in: AttendanceResponse | null;
  }> {
    return apiClient.get(`/attendance/check_in_status/${personId}`);
  },
};
