import type {
    AttendanceResult,
    AttendanceRecord
} from '@/services/attendanceService';


export const RECORD_ATTENDANCE_REQUEST = 
    'RECORD_ATTENDANCE_REQUEST';

export const RECORD_ATTENDANCE_SUCCESS = 
    'RECORD_ATTENDANCE_SUCCESS';

export const RECORD_ATTENDANCE_FAILURE = 
    'RECORD_ATTENDANCE_FAILURE';

export const FETCH_ATTENDANCE_REQUEST = 
    'FETCH_ATTENDANCE_REQUEST';

export const FETCH_ATTENDANCE_SUCCESS = 
    'FETCH_ATTENDANCE_SUCCESS';

export const FETCH_ATTENDANCE_FAILURE = 
    'FETCH_ATTENDANCE_FAILURE';

export const recordAttendanceRequest = (
    eventId: string,
    studentId: string,
    studentName: string,
    course: string
) => ({
    type: RECORD_ATTENDANCE_REQUEST,
    payload: {
        eventId,
        studentId,
        studentName,
        course,
    },
});

export const recordAttendanceSuccess = (
    result: AttendanceResult
) => ({
    type: RECORD_ATTENDANCE_SUCCESS,
    payload: result,
});

export const recordAttendanceFailure = (
    error: string
) => ({
    type: RECORD_ATTENDANCE_FAILURE,
    payload: error,
});


export const fetchAttendanceRequest = (eventId: string) => ({
    type: FETCH_ATTENDANCE_REQUEST,
    payload: eventId,
});

export const fetchAttendanceSuccess = (records: AttendanceRecord[]) => ({
    type: FETCH_ATTENDANCE_SUCCESS,
    payload: records,
});

export const fetchAttendanceFailure = (error: string) => ({
    type: FETCH_ATTENDANCE_FAILURE,
    payload: error,
});