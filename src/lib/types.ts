/**
 * API Response Types from project-barbiev2
 */

// ─ Authentication ─────────────────────────────────────────
export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface RefreshRequest {
  refresh_token: string;
}

export interface CurrentUserOut {
  id: string;
  username: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  is_superuser: boolean;
  is_delete: boolean;
}

// ─ User ──────────────────────────────────────────────────
export interface UserResponse {
  id: string;
  username: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  is_superuser: boolean;
  is_delete: boolean;
}

export interface UserCreate {
  username: string;
  email: string;
  password: string;
  full_name: string;
  is_superuser?: boolean;
}

// ─ Student ──────────────────────────────────────────────
export interface StudentResponse {
  id: string;
  user_id: string;
  student_id: string;
  date_of_birth: string;
  enrollment_date: string;
  is_active: boolean;
}

export interface StudentCreate {
  user_id: string;
  student_id: string;
  date_of_birth: string;
  enrollment_date: string;
}

// ─ Staff ────────────────────────────────────────────────
export interface StaffResponse {
  id: string;
  user_id: string;
  staff_id: string;
  position: string;
  department: string;
  hire_date: string;
  is_active: boolean;
}

export interface StaffCreate {
  user_id: string;
  staff_id: string;
  position: string;
  department: string;
  hire_date: string;
}

// ─ Face Analysis ────────────────────────────────────────
export interface FaceSampleResponse {
  id: string;
  person_id: string;
  face_embedding: number[];
  image_hash: string;
  created_at: string;
}

export interface LivenessPublicOut {
  is_live: boolean;
  confidence: number;
}

export interface FaceRecognitionResult {
  matched: boolean;
  person_id: string | null;
  confidence: number;
  match_info: {
    name: string;
    type: string;
  } | null;
}

export interface FaceVerificationResult {
  is_match: boolean;
  confidence: number;
  message: string;
}

// ─ Attendance ──────────────────────────────────────────
export interface AttendanceResponse {
  id: string;
  person_id: string;
  status: "present" | "absent" | "late";
  timestamp: string;
  location: string | null;
}

export interface AttendanceCreate {
  person_id: string;
  status: "present" | "absent" | "late";
  location?: string;
}

export interface AttendanceSummary {
  total_days: number;
  present_days: number;
  absent_days: number;
  late_days: number;
  attendance_rate: number;
}

// ─ Error Response ──────────────────────────────────────
export interface ApiError {
  detail: string;
  status_code?: number;
}

// ─ API Response Wrapper ────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
