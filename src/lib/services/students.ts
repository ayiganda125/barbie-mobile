/**
 * Students API Service
 */

import { apiClient } from "./api-client";
import { StudentCreate, StudentResponse } from "./types";

export const studentService = {
  /**
   * Create a new student
   */
  async createStudent(student: StudentCreate): Promise<StudentResponse> {
    return apiClient.post<StudentResponse>("/students", student);
  },

  /**
   * Get all students
   */
  async getAllStudents(): Promise<StudentResponse[]> {
    return apiClient.get<StudentResponse[]>("/students");
  },

  /**
   * Get student by ID
   */
  async getStudentById(studentId: string): Promise<StudentResponse> {
    return apiClient.get<StudentResponse>(`/students/${studentId}`);
  },

  /**
   * Get student by user ID
   */
  async getStudentByUserId(userId: string): Promise<StudentResponse> {
    return apiClient.get<StudentResponse>(`/students/user/${userId}`);
  },

  /**
   * Update student
   */
  async updateStudent(
    studentId: string,
    data: Partial<StudentCreate>
  ): Promise<StudentResponse> {
    return apiClient.put<StudentResponse>(`/students/${studentId}`, data);
  },

  /**
   * Delete student
   */
  async deleteStudent(studentId: string): Promise<void> {
    return apiClient.delete(`/students/${studentId}`);
  },

  /**
   * Search students
   */
  async searchStudents(query: string): Promise<StudentResponse[]> {
    return apiClient.get<StudentResponse[]>(`/students/search?q=${query}`);
  },
};
