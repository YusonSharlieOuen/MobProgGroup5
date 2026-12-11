
import React, { useEffect, useState } from 'react';

import {
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { router, useLocalSearchParams } from 'expo-router';

import {
  createEvent,
  getEventById,
  updateEvent,
  EventRestriction,
} from '../../services/eventService';

export default function AddEventScreen() {
  const params = useLocalSearchParams<{
    eventId?: string | string[];
  }>();

  const eventId = Array.isArray(params.eventId)
    ? params.eventId[0]
    : params.eventId;

  const isEditing = !!eventId;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [eventDate, setEventDate] = useState('');

  const [restriction, setRestriction] =
    useState<EventRestriction>('once_per_session');

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  function getTodayDate() {
    const today = new Date();

    return [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0'),
    ].join('-');
  }

  useEffect(() => {
    if (eventId) {
      loadEvent(eventId);
    } else {
      setEventDate(getTodayDate());
    }
  }, [eventId]);

  async function loadEvent(id: string) {
    try {
      setLoading(true);

      const event = await getEventById(id);

      if (!event) {
        Alert.alert('Error', 'Event not found.', [
          { text: 'OK', onPress: () => router.back() },
        ]);
        return;
      }

      setName(event.name);
      setDescription(event.description || '');
      setEventDate(event.event_date);
      setRestriction(event.restriction || 'once_per_session');

    } catch (error: any) {
      Alert.alert(
        'Error',
        error.message || 'Unable to load event.'
      );
    } finally {
      setLoading(false);
    }
  }

  function isValidEventDate(date: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return false;
    }

    const [year, month, day] = date.split('-').map(Number);
    const parsed = new Date(year, month - 1, day);

    return (
      parsed.getFullYear() === year &&
      parsed.getMonth() === month - 1 &&
      parsed.getDate() === day
    );
  }

  async function handleSave() {
    if (saving || loading) return;

    if (!name.trim()) {
      Alert.alert('Required', 'Please enter an event name.');
      return;
    }

    if (!isValidEventDate(eventDate)) {
      Alert.alert(
        'Invalid Date',
        'Enter a valid date using YYYY-MM-DD format.'
      );
      return;
    }

    try {
      setSaving(true);

      const eventData = {
        name: name.trim(),
        description: description.trim() || null,
        event_date: eventDate,
        restriction,
      };

      if (isEditing && eventId) {
        await updateEvent(eventId, eventData);

        Alert.alert(
          'Success',
          'Event updated successfully!',
          [{ text: 'OK', onPress: () => router.back() }]
        );
      } else {
        await createEvent(eventData);

        Alert.alert(
          'Success',
          'Event created successfully!',
          [{ text: 'OK', onPress: () => router.back() }]
        );
      }
    } catch (error: any) {
      console.error('Save event error:', error);

      Alert.alert(
        'Save Failed',
        error.message || 'Unable to save event.'
      );
    } finally {
      setSaving(false);
    }
  }

  const options: {
    value: EventRestriction;
    title: string;
    description: string;
  }[] = [
    {
      value: 'once_per_session',
      title: 'Once Per Session',
      description: 'Students can only record attendance once per event session.',
    },
    {
      value: 'once_per_day',
      title: 'Once Per Day',
      description: 'Students can only record attendance once each day.',
    },
    {
      value: 'none',
      title: 'No Restriction',
      description: 'Allow repeated attendance scans.',
    },
  ];

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#142B50" />
        <Text style={styles.loadingText}>Loading event...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>
          {isEditing ? 'Edit Event' : 'Create Event'}
        </Text>

        <Text style={styles.subtitle}>
          {isEditing
            ? 'Update your event information.'
            : 'Enter the details of your new event.'}
        </Text>

        <Text style={styles.label}>Event Name *</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter event name"
          placeholderTextColor="#94A3B8"
          value={name}
          onChangeText={setName}
          maxLength={100}
        />

        <Text style={styles.label}>Description</Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter event description"
          placeholderTextColor="#94A3B8"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <Text style={styles.label}>Event Date *</Text>

        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#94A3B8"
          value={eventDate}
          onChangeText={setEventDate}
          keyboardType="numbers-and-punctuation"
          maxLength={10}
        />

        <Text style={styles.label}>Attendance Restriction</Text>

        {options.map((option) => (
          <Pressable
            key={option.value}
            style={[
              styles.option,
              restriction === option.value && styles.selectedOption,
            ]}
            onPress={() => setRestriction(option.value)}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>
                {option.title}
              </Text>

              <Text style={styles.optionDescription}>
                {option.description}
              </Text>
            </View>

            <Text style={styles.check}>
              {restriction === option.value ? '✓' : ''}
            </Text>
          </Pressable>
        ))}

        <Pressable
          style={[
            styles.saveButton,
            saving && styles.disabledButton,
          ]}
          onPress={handleSave}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveText}>
              {isEditing ? 'Save Changes' : 'Create Event'}
            </Text>
          )}
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => router.back()}
          disabled={saving}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FA',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F6FA',
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#142B50',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#142B50',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9E0E8',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: '#142B50',
  },
  textArea: {
    minHeight: 100,
  },
  option: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9E0E8',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionContent: {
    flex: 1,
  },
  selectedOption: {
    borderColor: '#142B50',
    backgroundColor: '#EAF0FA',
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#142B50',
  },
  optionDescription: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
  },
  check: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#142B50',
    marginLeft: 10,
  },
  saveButton: {
    backgroundColor: '#142B50',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  disabledButton: {
    opacity: 0.6,
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 5,
  },
  cancelText: {
    color: '#64748B',
    fontWeight: 'bold',
  },
});
