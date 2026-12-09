import type {
    QREvent,
    CreateEventInput,
} from '@/services/eventService';

export const FETCH_EVENTS_REQUEST = 'FETCH_EVENTS_REQUEST';
export const FETCH_EVENTS_SUCCESS = 'FETCH_EVENTS_SUCCESS';
export const FETCH_EVENTS_FAILURE = 'FETCH_EVENTS_FAILURE';

export const CREATE_EVENT_REQUEST = 'CREATE_EVENT_REQUEST';
export const CREATE_EVENT_SUCCESS = 'CREATE_EVENT_SUCCESS';
export const CREATE_EVENT_FAILURE = 'CREATE_EVENT_FAILURE';

export const UPDATE_EVENT_REQUEST = 'UPDATE_EVENT_REQUEST';
export const UPDATE_EVENT_SUCCESS = 'UPDATE_EVENT_SUCCESS';
export const UPDATE_EVENT_FAILURE = 'UPDATE_EVENT_FAILURE';

export const DELETE_EVENT_REQUEST = 'DELETE_EVENT_REQUEST';
export const DELETE_EVENT_SUCCESS = 'DELETE_EVENT_SUCCESS';
export const DELETE_EVENT_FAILURE = 'DELETE_EVENT_FAILURE';


export const fetchEventsRequest = () => ({
    type: FETCH_EVENTS_REQUEST,
});

export const fetchEventsSuccess = (events: QREvent[]) => ({
    type: FETCH_EVENTS_SUCCESS,
    payload: events,
});

export const fetchEventsFailure = (error: string) => ({
    type: FETCH_EVENTS_FAILURE,
    payload: error,
});


export const createEventRequest = (event: CreateEventInput) => ({
    type: CREATE_EVENT_REQUEST,
    payload: event,
});

export const createEventSuccess = (event: QREvent) => ({
    type: CREATE_EVENT_SUCCESS,
    payload: event,
});

export const createEventFailure = (error: string) => ({
    type: CREATE_EVENT_FAILURE,
    payload: error,
});


export const updateEventRequest = (
    id: string,
    updates: Partial<CreateEventInput>
) => ({
    type: UPDATE_EVENT_REQUEST,
    payload: { id, updates },
});

export const updateEventSuccess = (event: QREvent) => ({
    type: UPDATE_EVENT_SUCCESS,
    payload: event,
});

export const updateEventFailure = (error: string) => ({
    type: UPDATE_EVENT_FAILURE,
    payload: error,
});


export const deleteEventRequest = (id: string) => ({
    type: DELETE_EVENT_REQUEST,
    payload: id,
});

export const deleteEventSuccess = (id: string) => ({
    type: DELETE_EVENT_SUCCESS,
    payload: id,
});

export const deleteEventFailure = (error: string) => ({
    type: DELETE_EVENT_FAILURE,
    payload: error,
});