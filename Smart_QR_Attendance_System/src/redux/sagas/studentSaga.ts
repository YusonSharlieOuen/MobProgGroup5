import { call, put, takeLatest } from 'redux-saga/effects';

import {
    FETCH_STUDENT_REQUEST,
    fetchStudentsSuccess,
    fetchStudentsFailure,

    FETCH_STUDENT_BY_ID_REQUEST,
    fetchStudentByIdSuccess,
    fetchStudentByIdFailure,
} from '../actions/studentActions';

import {
    getStudents,
    getStudentById,
} from '@/services/studentService';

function* handleFetchStudents(): Generator<any, void, any> {
    try {
        const students = yield call(getStudents);

        yield put(fetchStudentsSuccess(students));

    } catch (error) {
        yield put(
            fetchStudentsFailure(
                error instanceof Error ? error.message : String(error)
            )
        );
    }
}

function* handleFetchStudentById(action: any): Generator<any, void, any> {
    try {
        const student = yield call(
            getStudentById,
            action.payload
        );

        yield put(fetchStudentByIdSuccess(student));
    } catch (error) {
        yield put(
            fetchStudentByIdFailure(
                error instanceof Error ? error.message : String(error)
            )
        );
    }
}

export default function* studentSaga() {
    yield takeLatest(
        FETCH_STUDENT_REQUEST,
        handleFetchStudents
    );

    yield takeLatest(
        FETCH_STUDENT_BY_ID_REQUEST,
        handleFetchStudentById
    );
}