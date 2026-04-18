/**
 * Custom Hooks Index
 */

export { useAuth } from "../context/AuthContext";
export {
    useAsync, useAttendanceSummary, useCheckInStatus, useCheckLiveness, useEnrollFace, useEnrollmentStatus,
    useFaceSamples, usePersonAttendance, useRecognizeFace, useRecordAttendance, useStaff, useStaffByDepartment, useStaffById,
    useStaffByUserId, useStaffSearch, useStudent,
    useStudentByUserId, useStudents, useStudentSearch, useTodayAttendance, useUser, useUsers, useUserSearch, useVerifyFace
} from "./useApi";
export type { UseAsyncState } from "./useApi";

