import {
    FETCH_EVENTS_REQUEST,
    FETCH_EVENTS_SUCCESS,
    FETCH_EVENTS_FAILURE,

    CREATE_EVENT_REQUEST,
    CREATE_EVENT_SUCCESS,
    CREATE_EVENT_FAILURE,

    UPDATE_EVENT_REQUEST,
    UPDATE_EVENT_SUCCESS,
    UPDATE_EVENT_FAILURE,

    DELETE_EVENT_REQUEST,
    DELETE_EVENT_SUCCESS,
    DELETE_EVENT_FAILURE,
} from '../actions/eventActions';

import type { QREvent } from '@/services/eventService';


interface EventState {
    events: QREvent[];
    loading: boolean;
    error: string | null;
}

const initialState: EventState = {
    events: [],
    loading: false,
    error: null,
};


export default function eventReducer (
    state = initialState,
    action: any
): EventState {

    switch (action.type) {

        case FETCH_EVENTS_REQUEST:
        case CREATE_EVENT_REQUEST:
        case UPDATE_EVENT_REQUEST:
        case DELETE_EVENT_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
            };

        case FETCH_EVENTS_SUCCESS:
            return {
                ...state,
                loading: false,
                events: action.payload,
                error: null,
            };

        case CREATE_EVENT_SUCCESS:
            return {
                ...state,
                loading: false,
                events: [...state.events, action.payload],
                error: null,
            };

        case UPDATE_EVENT_SUCCESS:
            return {
                ...state,
                loading: false,
                events: state.events.map((event) =>
                    event.id === action.payload.id
                        ? action.payload
                        : event
                ),
                error: null,
            };

        case DELETE_EVENT_SUCCESS:
            return {
                ...state,
                loading: false,
                events: state.events.filter(
                    (event) => event.id !== action.payload
                ),
                error: null,
            };

        case FETCH_EVENTS_FAILURE:
        case CREATE_EVENT_FAILURE:
        case UPDATE_EVENT_FAILURE:
        case DELETE_EVENT_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };

        default:
            return state;
    }
}