import { combineReducers } from '@reduxjs/toolkit';
import eventReducer from './eventReducer';
import attendanceReducer from './attendanceReducer';
import studentReducer from './studentReducer';

const rootReducer = combineReducers({
    attendance: attendanceReducer,
    events: eventReducer,
    students: studentReducer,
});

export default rootReducer;