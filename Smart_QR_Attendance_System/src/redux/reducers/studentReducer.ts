import {
    FETCH_STUDENT_REQUEST,
    FETCH_STUDENT_SUCCESS,
    FETCH_STUDENT_FAILURE,

    FETCH_STUDENT_BY_ID_REQUEST,
    FETCH_STUDENT_BY_ID_SUCCESS,
    FETCH_STUDENT_BY_ID_FAILURE,
} from '../actions/studentActions';

import type { QRStudent } from '@/services/studentService';

interface StudentState {
    students: QRStudent[];
    selectedStudent: QRStudent | null;
    loading: boolean;
    error: string | null;
}

const initialState: StudentState = {
    students: [],
    selectedStudent: null,
    loading: false,
    error: null,
};

export default function studentReducer(
    state = initialState,
    action: any
): StudentState {
    switch (action.type) {
        case FETCH_STUDENT_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
            };

        case FETCH_STUDENT_SUCCESS:
            return {
                ...state,
                loading: false,
                students: action.payload,
                error: null,
            };

        case FETCH_STUDENT_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };

        case FETCH_STUDENT_BY_ID_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
                selectedStudent: null,
            };

        case FETCH_STUDENT_BY_ID_SUCCESS:
            return {
                ...state,
                loading: false,
                selectedStudent: action.payload,
                error: null,
            };

        case FETCH_STUDENT_BY_ID_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        
        
        default:
            return state;
    }
}