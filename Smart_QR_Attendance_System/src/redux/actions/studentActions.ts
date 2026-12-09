import type { QRStudent } from '@/services/studentService';

export const FETCH_STUDENT_REQUEST = 'FETCH_STUDENT_REQUEST';
export const FETCH_STUDENT_SUCCESS = 'FETCH_STUDENT_SUCCESS';
export const FETCH_STUDENT_FAILURE = 'FETCH_STUDENT_FAILURE';

export const FETCH_STUDENT_BY_ID_REQUEST = 'FETCH_STUDENT_BY_ID_REQUEST';
export const FETCH_STUDENT_BY_ID_SUCCESS = 'FETCH_STUDENT_BY_ID_SUCCESS';
export const FETCH_STUDENT_BY_ID_FAILURE = 'FETCH_STUDENT_BY_ID_FAILURE';

export const fetchStudentsRequest = () => ({
    type: FETCH_STUDENT_REQUEST,
});

export const fetchStudentsSuccess = (students: QRStudent[]) => ({
    type: FETCH_STUDENT_SUCCESS,
    payload: students,
});

export const fetchStudentsFailure = (error: string) => ({
    type: FETCH_STUDENT_FAILURE,
    payload: error,
});

export const fetchStudentByIdRequest = (studentId: string) => ({
    type: FETCH_STUDENT_BY_ID_REQUEST,
    payload: studentId,
});

export const fetchStudentByIdSuccess = (student: QRStudent | null) => ({
    type: FETCH_STUDENT_BY_ID_SUCCESS,
    payload: student,
});

export const fetchStudentByIdFailure = (error: string) => ({
    type: FETCH_STUDENT_BY_ID_FAILURE,
    payload: error,
});