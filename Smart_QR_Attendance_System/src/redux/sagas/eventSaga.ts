import { call, put, takeLatest, takeEvery } from 'redux-saga/effects';

import {
    FETCH_EVENTS_REQUEST,
    CREATE_EVENT_REQUEST,
    UPDATE_EVENT_REQUEST,
    DELETE_EVENT_REQUEST,

    fetchEventsSuccess,
    fetchEventsFailure,

    createEventSuccess,
    createEventFailure,

    updateEventSuccess,
    updateEventFailure,

    deleteEventSuccess,
    deleteEventFailure,
} from '../actions/eventActions';

import {
    getEvents,
    createEvent,
    updateEvent,
    deleteEvent,
} from '@/services/eventService';


function* handleFetchEvents(): Generator<any, void, any> {
    try {
        const events = yield call(getEvents);

        yield put(fetchEventsSuccess(events));
    } catch (error) {
        yield put(
            fetchEventsFailure(
                error instanceof Error ? error.message : String(error)
            )
        );
    }
}

function* handleCreateEvent(action: any): Generator<any, void, any> {
    try {
        const event = yield call(
            createEvent,
            action.payload
        );

        yield put(createEventSuccess(event));
    } catch (error) {
        yield put(
            createEventFailure(
                error instanceof Error ? error.message : String(error)
            )
        );
    }
}

function* handleUpdateEvent(action: any): Generator<any, void, any> {
    try {
        const { id, updates } = action.payload;

        const event = yield call(
            updateEvent,
            id,
            updates
        );

        yield put(updateEventSuccess(event));
    } catch (error) {
        yield put(
            updateEventFailure(
                error instanceof Error ? error.message : String(error)
            )
        );
    }
}

function* handleDeleteEvent(action: any): Generator<any, void, any> {
    try {
        const id = action.payload;

        yield call(deleteEvent, id);

        yield put(deleteEventSuccess(id));
    } catch (error) {
        yield put(
            deleteEventFailure(
                error instanceof Error ? error.message : String(error)
            )
        );
    }
}


export default function* eventSaga() {
    yield takeLatest(
        FETCH_EVENTS_REQUEST,
        handleFetchEvents
    );

    yield takeEvery(
        CREATE_EVENT_REQUEST,
        handleCreateEvent
    );

    yield takeEvery(
        UPDATE_EVENT_REQUEST,
        handleUpdateEvent
    );

    yield takeEvery(
        DELETE_EVENT_REQUEST,
        handleDeleteEvent
    );
}