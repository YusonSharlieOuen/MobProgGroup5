// This page is only for testing purposes.
// UI redesigned: navy and gold theme, organized sections, collapsible developer tools.
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { supabase } from '@/services/supabase';
import { createEvent, getEvents } from '@/services/eventService';
import { useDispatch, useSelector } from 'react-redux';

import {
  fetchStudentsRequest,
  fetchStudentByIdRequest,
} from '@/redux/actions/studentActions';

import {
  recordAttendanceRequest,
  fetchAttendanceRequest,
} from '@/redux/actions/attendanceActions';

import {
  fetchEventsRequest,
  createEventRequest,
  updateEventRequest,
  deleteEventRequest,
} from '@/redux/actions/eventActions';

import { Palette } from '@/constants/palette';

const BORDER = '#26346B';
const MUTED = '#94A3B8';
const TEXT = '#F8FAFC';

function DevButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.devButton, pressed && { opacity: 0.7 }]}
    >
      <Text style={styles.devButtonText}>{title}</Text>
    </Pressable>
  );
}

function SectionTitle({ icon, title }: { icon: any; title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Ionicons name={icon} size={18} color={Palette.primary} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

export default function TestPage() {
  const [connectionStatus, setConnectionStatus] = useState('Testing connection...');
  const [testResult, setTestResult] = useState('');
  const [showDevTools, setShowDevTools] = useState(false);

  const dispatch = useDispatch();

  const attendanceState = useSelector((state: any) => state.attendance);
  const eventState = useSelector((state: any) => state.events);
  const studentState = useSelector((state: any) => state.students);

  const connected = connectionStatus.includes('successful');
  const failed = connectionStatus.includes('failed');

  useEffect(() => {
    async function testConnection() {
      const { error } = await supabase.from('QREvent').select('id').limit(1);

      if (error) {
        setConnectionStatus(`Connection failed: ${error.message}`);
      } else {
        setConnectionStatus('Supabase connection successful!');
      }
    }

    testConnection();
    dispatch(fetchEventsRequest());
  }, []);

  async function testEventService() {
    try {
      const newEvent = await createEvent({
        name: 'Expo Service Test',
        description: 'Testing eventService',
        event_date: new Date().toLocaleDateString('en-CA', {
          timeZone: 'Asia/Manila',
        }),
        restriction: 'once_per_session',
      });

      const events = await getEvents();

      setTestResult(`Created: ${newEvent.name}\nTotal events: ${events.length}`);
    } catch (error) {
      setTestResult(
        `Error: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  async function testReduxAttendance() {
    try {
      const newEvent = await createEvent({
        name: 'Redux Attendance Test',
        description: 'Testing Redux Saga',
        event_date: new Date().toLocaleDateString('en-CA', {
          timeZone: 'Asia/Manila',
        }),
        restriction: 'once_per_session',
      });

      dispatch(
        recordAttendanceRequest(
          newEvent.id,
          '9999999998',
          'Redux Test Student',
          'BSIT'
        )
      );
    } catch (error) {
      console.error('Redux test error:', error);
    }
  }

  function testReduxFetchEvents() {
    dispatch(fetchEventsRequest());
  }

  function testReduxCreateEvent() {
    dispatch(
      createEventRequest({
        name: 'Redux Create Test',
        description: 'Testing event creation through Redux Saga',
        event_date: new Date().toLocaleDateString('en-CA', {
          timeZone: 'Asia/Manila',
        }),
        restriction: 'once_per_session',
      })
    );
  }

  function testReduxUpdateEvent() {
    const testEvent = eventState.events.find(
      (event: any) => event.name === 'Redux Create Test'
    );

    if (!testEvent) {
      console.log('Test event not found.');
      return;
    }

    dispatch(
      updateEventRequest(testEvent.id, {
        name: 'Redux Update Test',
        description: 'Successfully updated through Redux Saga',
      })
    );
  }

  function testReduxDeleteEvent() {
    const testEvent = eventState.events.find(
      (event: any) => event.name === 'Redux Update Test'
    );

    if (!testEvent) {
      console.log('Test event not found.');
      return;
    }

    dispatch(deleteEventRequest(testEvent.id));
  }

  function testReduxFetchAttendance() {
    const testEvent = eventState.events.find(
      (event: any) => event.name === 'QR Attendance Test 3'
    );

    if (!testEvent) {
      console.log('Test event not found.');
      return;
    }

    dispatch(fetchAttendanceRequest(testEvent.id));
  }

  function testReduxFetchStudents() {
    dispatch(fetchStudentsRequest());
  }

  const testReduxFetchStudentById = () => {
    dispatch(fetchStudentByIdRequest('9999999999'));
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.iconWrap}>
          <Ionicons name="qr-code" size={60} color={Palette.primary} />
        </View>

        <Text style={styles.title}>Smart QR Attendance</Text>
        <Text style={styles.subtitle}>
          Scan your class QR code and record your attendance in seconds.
        </Text>

        {/* Connection status */}
        <View
          style={[
            styles.statusPill,
            failed && { borderColor: Palette.error },
            connected && { borderColor: Palette.success },
          ]}
        >
          <View
            style={[
              styles.statusDot,
              {
                backgroundColor: failed
                  ? Palette.error
                  : connected
                  ? Palette.success
                  : MUTED,
              },
            ]}
          />
          <Text style={styles.statusText}>{connectionStatus}</Text>
        </View>

        {/* Main action */}
        <Link href="/screens/scan" asChild>
          <Pressable
            style={({ pressed }) => [
              styles.scanButton,
              pressed && { backgroundColor: Palette.primaryDark },
            ]}
          >
            <Ionicons name="scan" size={22} color={Palette.navy} />
            <Text style={styles.scanText}>Scan</Text>
          </Pressable>
        </Link>

        {/* Events */}
        <View style={styles.section}>
          <SectionTitle icon="calendar" title="Events" />
          <Text style={styles.sectionNote}>
            {eventState.loading
              ? 'Fetching events...'
              : eventState.error
              ? `Error: ${eventState.error}`
              : `${eventState.events.length} events found`}
          </Text>

          {eventState.events.length === 0 && !eventState.loading && (
            <View style={styles.emptyBox}>
              <Ionicons name="calendar-outline" size={32} color={MUTED} />
              <Text style={styles.emptyText}>No events yet</Text>
            </View>
          )}

          {eventState.events.map((event: any) => (
            <View key={event.id} style={styles.eventCard}>
              <View style={styles.eventIcon}>
                <Ionicons name="calendar" size={20} color={Palette.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.eventName} numberOfLines={1}>
                  {event.name}
                </Text>
                {!!event.event_date && (
                  <Text style={styles.eventMeta}>{event.event_date}</Text>
                )}
              </View>
              <Ionicons name="chevron-forward" size={18} color={MUTED} />
            </View>
          ))}
        </View>

        {/* Developer tools (collapsible) */}
        <Pressable
          style={styles.devToggle}
          onPress={() => setShowDevTools(!showDevTools)}
        >
          <Ionicons name="construct" size={18} color={Palette.primary} />
          <Text style={styles.devToggleText}>Developer tools</Text>
          <Ionicons
            name={showDevTools ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={MUTED}
          />
        </Pressable>

        {showDevTools && (
          <View style={styles.devPanel}>
            <SectionTitle icon="flask" title="Event tests" />
            <DevButton title="Test Event Service" onPress={testEventService} />
            <DevButton title="Fetch Events" onPress={testReduxFetchEvents} />
            <DevButton title="Create Event" onPress={testReduxCreateEvent} />
            <DevButton title="Update Event" onPress={testReduxUpdateEvent} />
            <DevButton title="Delete Event" onPress={testReduxDeleteEvent} />
            {!!testResult && <Text style={styles.resultText}>{testResult}</Text>}

            <SectionTitle icon="people" title="Attendance tests" />
            <DevButton title="Record Attendance" onPress={testReduxAttendance} />
            <DevButton title="Fetch Attendance" onPress={testReduxFetchAttendance} />
            <Text style={styles.resultText}>
              {attendanceState.loading
                ? 'Recording attendance...'
                : attendanceState.error
                ? `Error: ${attendanceState.error}`
                : attendanceState.result
                ? `Result: ${attendanceState.result.result}`
                : 'Redux attendance not tested yet.'}
            </Text>
            <Text style={styles.resultText}>
              Loading: {String(attendanceState.loading)}
              {'\n'}Records: {attendanceState.records.length}
            </Text>

            {attendanceState.records.map((record: any) => (
              <View key={record.id} style={styles.recordCard}>
                <Text style={styles.recordName}>
                  {record.QRStudent?.student_name ?? 'Unknown'}
                </Text>
                <Text style={styles.eventMeta}>
                  {record.student_id} · {record.QRStudent?.course ?? 'Unknown'}
                </Text>
                <Text style={styles.eventMeta}>
                  {record.attendance_date} · {record.scanned_at}
                </Text>
              </View>
            ))}

            <SectionTitle icon="school" title="Student tests" />
            <DevButton title="Fetch Students" onPress={testReduxFetchStudents} />
            <DevButton title="Fetch Student By ID" onPress={testReduxFetchStudentById} />
            <Text style={styles.resultText}>
              {studentState.loading
                ? 'Fetching students...'
                : studentState.error
                ? `Error: ${studentState.error}`
                : `Retrieved ${studentState.students.length} students.`}
            </Text>

            {studentState.students.map((student: any) => (
              <View key={student.student_id} style={styles.recordCard}>
                <Text style={styles.recordName}>{student.student_name}</Text>
                <Text style={styles.eventMeta}>
                  {student.student_id} · {student.course}
                </Text>
              </View>
            ))}

            <Text style={styles.resultText}>
              {studentState.selectedStudent
                ? `Name: ${studentState.selectedStudent.student_name}\nStudent ID: ${studentState.selectedStudent.student_id}\nCourse: ${studentState.selectedStudent.course}`
                : 'No student selected or student not found.'}
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Palette.navy,
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    paddingTop: 40,
    paddingBottom: 60,
  },
  content: {
    width: '100%',
    maxWidth: 560,
    alignItems: 'center',
  },
  iconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Palette.navyLight,
    borderWidth: 2,
    borderColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: TEXT,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    maxWidth: 320,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Palette.navyLight,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    color: TEXT,
    fontSize: 13,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Palette.primary,
    paddingVertical: 16,
    paddingHorizontal: 56,
    borderRadius: 999,
    marginBottom: 36,
    minWidth: 240,
  },
  scanText: {
    color: Palette.navy,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  section: {
    width: '100%',
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    marginBottom: 8,
  },
  sectionTitle: {
    color: TEXT,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionNote: {
    color: MUTED,
    fontSize: 13,
    marginBottom: 12,
  },
  emptyBox: {
    alignItems: 'center',
    padding: 24,
    gap: 8,
    backgroundColor: Palette.navyLight,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
  },
  emptyText: {
    color: MUTED,
    fontSize: 14,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Palette.navyLight,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  eventIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Palette.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventName: {
    color: TEXT,
    fontSize: 15,
    fontWeight: '600',
  },
  eventMeta: {
    color: MUTED,
    fontSize: 12,
    marginTop: 2,
  },
  devToggle: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Palette.navyLight,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  devToggleText: {
    flex: 1,
    color: TEXT,
    fontSize: 15,
    fontWeight: '600',
  },
  devPanel: {
    width: '100%',
    marginTop: 12,
    padding: 16,
    backgroundColor: Palette.navyLight,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
  },
  devButton: {
    borderWidth: 1.5,
    borderColor: Palette.primary,
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
    marginVertical: 4,
  },
  devButtonText: {
    color: Palette.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  resultText: {
    color: MUTED,
    fontSize: 13,
    marginVertical: 8,
    lineHeight: 19,
  },
  recordCard: {
    backgroundColor: Palette.navy,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  recordName: {
    color: TEXT,
    fontSize: 14,
    fontWeight: '600',
  },
});