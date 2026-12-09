import { supabase } from './supabase';

export type EventRestriction = 
    | 'once_per_session'
    | 'once_per_day'
    | 'none';

export interface QREvent {
    id: string;
    name: string;
    description: string | null;
    event_date: string;
    restriction: EventRestriction;
    created_at: string;
}

export interface CreateEventInput {
    name: string;
    description?: string | null;
    event_date: string;
    restriction: EventRestriction;
}

export async function getEvents(): Promise<QREvent[]> {
    const { data, error } = await supabase
        .from('QREvent')
        .select('*')
        .order('event_date', {ascending: true });
    
    if (error) {
        throw error;
    }

    return data as QREvent[];
}

export async function createEvent(
    event: CreateEventInput
): Promise<QREvent> {

    const { data, error } = await supabase
        .from('QREvent')
        .insert(event)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data as QREvent;
}

export async function updateEvent(
    id: string,
    updates: Partial<CreateEventInput>
): Promise<QREvent> {

    const { data, error } = await supabase
        .from('QREvent')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data as QREvent;
}

export async function deleteEvent(id: string): Promise<void> {
    const { error } = await supabase
        .from('QREvent')
        .delete()
        .eq('id', id);

    if (error) {
        throw error;
    }
}