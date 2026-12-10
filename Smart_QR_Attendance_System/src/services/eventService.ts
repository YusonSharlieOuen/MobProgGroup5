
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

// GET ALL EVENTS
export async function getEvents(): Promise<QREvent[]> {
  const { data, error } = await supabase
    .from('QREvent')
    .select('*')
    .order('event_date', { ascending: true });

  if (error) {
    console.error('Get events error:', error.message);
    throw error;
  }

  return (data || []) as QREvent[];
}

// GET EVENT BY ID
export async function getEventById(
  id: string
): Promise<QREvent | null> {
  if (!id) {
    throw new Error('Event ID is required.');
  }

  const { data, error } = await supabase
    .from('QREvent')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Get event error:', error.message);
    throw error;
  }

  return data as QREvent | null;
}

// CREATE EVENT
export async function createEvent(
  event: CreateEventInput
): Promise<QREvent> {
  const { data, error } = await supabase
    .from('QREvent')
    .insert({
      name: event.name,
      description: event.description ?? null,
      event_date: event.event_date,
      restriction: event.restriction,
    })
    .select()
    .single();

  if (error) {
    console.error('Create event error:', error.message);
    throw error;
  }

  if (!data) {
    throw new Error('Event was not created.');
  }

  return data as QREvent;
}

// UPDATE EVENT
export async function updateEvent(
  id: string,
  updates: Partial<CreateEventInput>
): Promise<QREvent> {
  if (!id) {
    throw new Error('Event ID is required.');
  }

  const { data, error } = await supabase
    .from('QREvent')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Update event error:', error.message);
    throw error;
  }

  if (!data) {
    throw new Error('Event was not updated.');
  }

  return data as QREvent;
}

// DELETE EVENT
export async function deleteEvent(
  id: string
): Promise<void> {
  if (!id) {
    throw new Error('Event ID is required.');
  }

  console.log('Deleting event:', id);

  const { data, error } = await supabase
    .from('QREvent')
    .delete()
    .eq('id', id)
    .select('id');

  if (error) {
    console.error('Delete event error:', error.message);
    throw error;
  }

  if (!data || data.length === 0) {
    throw new Error(
      'Event not deleted. Event ID was not found or DELETE permission is missing.'
    );
  }

  console.log('Successfully deleted event:', data[0].id);
}
