import { all, fork } from 'redux-saga/effects';

import attendanceSaga from './attendanceSaga';
import eventSaga from './eventSaga';
import studentSaga from './studentSaga';

export default function* rootSaga() {
    yield all([
        fork(attendanceSaga),
        fork(eventSaga),
        fork(studentSaga),
    ]);
}