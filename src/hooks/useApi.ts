/**
 * Custom Hooks for API Operations
 */

import { useCallback, useState } from "react";
import {
    AttendanceResponse,
    attendanceService,
    FaceRecognitionResult,
    FaceSampleResponse,
    faceService,
    FaceVerificationResult,
    LivenessPublicOut,
    StaffResponse,
    staffService,
    StudentResponse,
    studentService,
    UserResponse,
    userService
} from "../lib/services";

// ─ Error Type ────────────────────────────────────────────
export interface UseAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

// ─ useAsync Hook ─────────────────────────────────────────
/**
 * Generic hook for async operations
 */
export function useAsync<T>(
  asyncFunction: () => Promise<T>,
  immediate = true
) {
  const [state, setState] = useState<UseAsyncState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await asyncFunction();
      setState({ data: response, loading: false, error: null });
      return response;
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error instanceof Error ? error : new Error(String(error)),
      });
      throw error;
    }
  }, [asyncFunction]);

  if (immediate) {
    execute();
  }

  return { ...state, execute };
}

// ─ User Hooks ────────────────────────────────────────────

/**
 * Fetch all users
 */
export function useUsers() {
  return useAsync(() => userService.getAllUsers());
}

/**
 * Fetch user by ID
 */
export function useUser(userId: string | null) {
  return useAsync(
    () => userService.getUserById(userId!),
    !!userId
  );
}

/**
 * Search users
 */
export function useUserSearch(query: string) {
  const [results, setResults] = useState<UserResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const search = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await userService.searchUsers(searchQuery);
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, search };
}

// ─ Student Hooks ────────────────────────────────────────

/**
 * Fetch all students
 */
export function useStudents() {
  return useAsync(() => studentService.getAllStudents());
}

/**
 * Fetch student by ID
 */
export function useStudent(studentId: string | null) {
  return useAsync(
    () => studentService.getStudentById(studentId!),
    !!studentId
  );
}

/**
 * Fetch student by user ID
 */
export function useStudentByUserId(userId: string | null) {
  return useAsync(
    () => studentService.getStudentByUserId(userId!),
    !!userId
  );
}

/**
 * Search students
 */
export function useStudentSearch(query: string) {
  const [results, setResults] = useState<StudentResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const search = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await studentService.searchStudents(searchQuery);
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, search };
}

// ─ Staff Hooks ──────────────────────────────────────────

/**
 * Fetch all staff
 */
export function useStaff() {
  return useAsync(() => staffService.getAllStaff());
}

/**
 * Fetch staff by ID
 */
export function useStaffById(staffId: string | null) {
  return useAsync(
    () => staffService.getStaffById(staffId!),
    !!staffId
  );
}

/**
 * Fetch staff by user ID
 */
export function useStaffByUserId(userId: string | null) {
  return useAsync(
    () => staffService.getStaffByUserId(userId!),
    !!userId
  );
}

/**
 * Fetch staff by department
 */
export function useStaffByDepartment(department: string | null) {
  return useAsync(
    () => staffService.getStaffByDepartment(department!),
    !!department
  );
}

/**
 * Search staff
 */
export function useStaffSearch(query: string) {
  const [results, setResults] = useState<StaffResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const search = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await staffService.searchStaff(searchQuery);
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, search };
}

// ─ Face Analysis Hooks ──────────────────────────────────

/**
 * Enroll a face
 */
export function useEnrollFace() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const enroll = useCallback(
    async (
      file: { uri: string; type: string; name: string },
      personId: string
    ): Promise<FaceSampleResponse> => {
      setLoading(true);
      setError(null);

      try {
        const result = await faceService.enrollFace(file, personId);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { enroll, loading, error };
}

/**
 * Check liveness
 */
export function useCheckLiveness() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const check = useCallback(
    async (file: {
      uri: string;
      type: string;
      name: string;
    }): Promise<LivenessPublicOut> => {
      setLoading(true);
      setError(null);

      try {
        const result = await faceService.checkLiveness(file);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { check, loading, error };
}

/**
 * Recognize face
 */
export function useRecognizeFace() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const recognize = useCallback(
    async (file: {
      uri: string;
      type: string;
      name: string;
    }): Promise<FaceRecognitionResult> => {
      setLoading(true);
      setError(null);

      try {
        const result = await faceService.recognizeFace(file);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { recognize, loading, error };
}

/**
 * Verify face
 */
export function useVerifyFace() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const verify = useCallback(
    async (
      file: { uri: string; type: string; name: string },
      personId: string
    ): Promise<FaceVerificationResult> => {
      setLoading(true);
      setError(null);

      try {
        const result = await faceService.verifyFace(file, personId);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { verify, loading, error };
}

/**
 * Get enrollment status
 */
export function useEnrollmentStatus(personId: string | null) {
  return useAsync(
    () =>
      faceService.getEnrollmentStatus(personId!).then((res: any) => ({
        is_enrolled: res.is_enrolled,
        sample_count: res.sample_count,
        last_enrolled: res.last_enrolled,
      })),
    !!personId
  );
}

/**
 * Get face samples
 */
export function useFaceSamples(personId: string | null) {
  return useAsync(
    () => faceService.getFaceSamples(personId!),
    !!personId
  );
}

// ─ Attendance Hooks ────────────────────────────────────

/**
 * Record attendance
 */
export function useRecordAttendance() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const record = useCallback(
    async (data: {
      person_id: string;
      status: "present" | "absent" | "late";
      location?: string;
    }): Promise<AttendanceResponse> => {
      setLoading(true);
      setError(null);

      try {
        const result = await attendanceService.recordAttendance(data);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { record, loading, error };
}

/**
 * Get person attendance
 */
export function usePersonAttendance(personId: string | null) {
  return useAsync(
    () => attendanceService.getPersonAttendance(personId!),
    !!personId
  );
}

/**
 * Get attendance summary
 */
export function useAttendanceSummary(personId: string | null) {
  return useAsync(
    () => attendanceService.getAttendanceSummary(personId!),
    !!personId
  );
}

/**
 * Get today's attendance
 */
export function useTodayAttendance() {
  return useAsync(() => attendanceService.getTodayAttendance());
}

/**
 * Check in status
 */
export function useCheckInStatus(personId: string | null) {
  return useAsync(
    () =>
      attendanceService.checkInStatus(personId!).then((res: any) => ({
        checked_in: res.checked_in,
        last_check_in: res.last_check_in,
      })),
    !!personId
  );
}
