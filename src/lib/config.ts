/**
 * API Configuration
 * Environment-based configuration for API endpoints
 */

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8000";

export const apiConfig = {
  baseURL: API_BASE_URL,

  // Auth endpoints
  auth: {
    login: "/auth/login",
    refresh: "/auth/refresh",
    me: "/auth/me",
  },

  // User endpoints
  users: {
    list: "/users",
    create: "/users",
    getById: (id: string) => `/users/${id}`,
    update: (id: string) => `/users/${id}`,
    delete: (id: string) => `/users/${id}`,
    search: "/users/search",
  },

  // Student endpoints
  students: {
    list: "/students",
    create: "/students",
    getById: (id: string) => `/students/${id}`,
    getByUserId: (userId: string) => `/students/user/${userId}`,
    update: (id: string) => `/students/${id}`,
    delete: (id: string) => `/students/${id}`,
    search: "/students/search",
  },

  // Staff endpoints
  staff: {
    list: "/staffs",
    create: "/staffs",
    getById: (id: string) => `/staffs/${id}`,
    getByUserId: (userId: string) => `/staffs/user/${userId}`,
    update: (id: string) => `/staffs/${id}`,
    delete: (id: string) => `/staffs/${id}`,
    byDepartment: (dept: string) => `/staffs/department/${dept}`,
    search: "/staffs/search",
  },

  // Face analysis endpoints
  face: {
    enrollFace: "/live/face_enrollment",
    checkLiveness: "/live/check_liveness",
    recognize: "/live/recognize",
    verify: "/live/verify",
    enrollmentStatus: "/live/enrollment_status",
    faceSamples: "/live/face_samples",
    deleteSample: (id: string) => `/live/face_samples/${id}`,
    clearEmbeddings: "/live/clear_embeddings",
  },

  // Attendance endpoints
  attendance: {
    list: "/attendance",
    create: "/attendance",
    getById: (id: string) => `/attendance/${id}`,
    update: (id: string) => `/attendance/${id}`,
    delete: (id: string) => `/attendance/${id}`,
    byPerson: (personId: string) => `/attendance/person/${personId}`,
    summary: (personId: string) => `/attendance/summary/${personId}`,
    byDateRange: "/attendance/range",
    today: "/attendance/today",
    checkInStatus: (personId: string) => `/attendance/check_in_status/${personId}`,
  },
};

/**
 * Validate that API_BASE_URL is properly configured
 */
export function validateApiConfig(): boolean {
  if (!API_BASE_URL) {
    console.warn(
      "⚠️  EXPO_PUBLIC_API_URL is not set. Using default: http://localhost:8000"
    );
    return false;
  }

  try {
    new URL(API_BASE_URL);
    return true;
  } catch {
    console.error("❌ Invalid EXPO_PUBLIC_API_URL format:", API_BASE_URL);
    return false;
  }
}
