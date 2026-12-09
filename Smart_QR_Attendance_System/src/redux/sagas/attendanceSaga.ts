import { call, put, takeLatest } from 'redux-saga/effects';

import {
    RECORD_ATTENDANCE_REQUEST,
    recordAttendanceSuccess,
    recordAttendanceFailure,

    FETCH_ATTENDANCE_REQUEST,
    fetchAttendanceSuccess,
    fetchAttendanceFailure
} from '../actions/attendanceActions';

import { recordAttendance, getAttendanceByEvent } from '@/services/attendanceService';

function* handleRecordAttendance(action: any): Generator<any, void, any> {
    try {
        const { eventId, studentId, studentName, course } = action.payload;

        const result = yield call(
            recordAttendance,
            eventId,
            studentId,
            studentName,
            course
        );

        yield put(recordAttendanceSuccess(result));

    } catch (error) {
        yield put(
            recordAttendanceFailure(
                error instanceof Error ? error.message : String(error)
            )
        );
    }
}

function* handleFetchAttendance(action: any): Generator<any, void, any> {
    try {
        const records = yield call(
            getAttendanceByEvent,
            action.payload
        );

        yield put(fetchAttendanceSuccess(records));
    } catch (error) {
        yield put(
            fetchAttendanceFailure(
                error instanceof Error ? error.message : String(error)
            )
        );
    }
}


export default function* attendanceSaga() {
    yield takeLatest(
        RECORD_ATTENDANCE_REQUEST,
        handleRecordAttendance
    );

    yield takeLatest(
        FETCH_ATTENDANCE_REQUEST,
        handleFetchAttendance
    );
}