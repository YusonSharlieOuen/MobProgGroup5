import {
    RECORD_ATTENDANCE_REQUEST,
    RECORD_ATTENDANCE_SUCCESS,
    RECORD_ATTENDANCE_FAILURE,

    FETCH_ATTENDANCE_REQUEST,
    FETCH_ATTENDANCE_SUCCESS,
    FETCH_ATTENDANCE_FAILURE
} from '../actions/attendanceActions';

import type {
    AttendanceResult,
    AttendanceRecord
} from '@/services/attendanceService';

interface AttendanceState {
    loading: boolean;
    result: AttendanceResult | null;
    records: AttendanceRecord[];
    error: string | null;
}

const initialState: AttendanceState = {
    loading: false,
    result: null,
    records: [],
    error: null,
};

export default function attendanceReducer(
    state = initialState,
    action: any
): AttendanceState {
    
    switch (action.type) {
        case RECORD_ATTENDANCE_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
            };

        case RECORD_ATTENDANCE_SUCCESS:
            return {
                ...state,
                 loading: false,
                 result: action.payload,
                 error: null,
            };

        case RECORD_ATTENDANCE_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };

        case FETCH_ATTENDANCE_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
            };

        case FETCH_ATTENDANCE_SUCCESS:
            return {
                ...state,
                loading: false,
                records: action.payload,
                error: null,
            };

        case FETCH_ATTENDANCE_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
            
        
        default:
            return state;
    }
}