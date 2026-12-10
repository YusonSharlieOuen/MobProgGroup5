import React, { useCallback, useEffect, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';

import { getEvents, QREvent } from '../../services/eventService';
import * as attendanceLogic from '../../services/attendanceLogic';

type AttendanceRecord = {
  id: string;
  status: string;
  date: string;
  time: string;
  studentName?: string;
  student_name?: string;
  studentId?: string;
  student_id?: string;
  program?: string;
};

async function getAttendanceByEvent(eventId: string): Promise<AttendanceRecord[]> {
  const service = attendanceLogic as typeof attendanceLogic & {
    getAttendanceByEvent?: (id: string) => Promise<AttendanceRecord[]>;
  };

  if (typeof service.getAttendanceByEvent === 'function') {
    return service.getAttendanceByEvent(eventId);
  }

  return [];
}

type StudentInfo = {
  name: string;
  studentId: string | null;
  program: string | null;
};

// Treats "", "N/A", "null", "undefined", "-" as empty
function clean(value: unknown): string | null {
  const s = String(value ?? '').trim();
  if (!s || /^(n\/?a|null|undefined|-)$/i.test(s)) return null;
  return s;
}

function parseStudentQR(raw: string | null | undefined): StudentInfo {
  const text = String(raw ?? '').replace(/\s+/g, ' ').trim();

  if (!text) {
    return { name: '', studentId: null, program: null };
  }

  // JSON QR codes
  if (text.startsWith('{')) {
    try {
      const obj = JSON.parse(text);
      return {
        name: obj.name ?? obj.studentName ?? obj.student_name ?? '',
        studentId: clean(obj.studentId ?? obj.student_id),
        program: clean(obj.program ?? obj.course),
      };
    } catch {
      // not JSON
    }
  }

  // NAME  STUDENT_ID  PROGRAM
  const match = text.match(/^(.*?)\s*(\d{4}-?\d{4,8})\s*(.*)$/);

  if (!match) {
    return { name: text, studentId: null, program: null };
  }

  const [, name, studentId, program] = match;

  return {
    name: name.trim(),
    studentId: studentId.trim(),
    program: clean(program),
  };
}

function getStudentInfo(record: any): StudentInfo {
  const savedName = record.studentName ?? record.student_name ?? '';
  const parsed = parseStudentQR(savedName);

  return {
    name: parsed.name || savedName,
    studentId: clean(record.studentId ?? record.student_id) ?? parsed.studentId,
    program: clean(record.program) ?? parsed.program,
  };
}

/* ------------------------------------------------------------------ */
/* Screen                                                              */
/* ------------------------------------------------------------------ */

export default function EventAttendanceScreen() {

  const { eventId } = useLocalSearchParams<{ eventId: string }>();

  const [events, setEvents] = useState<QREvent[]>([]);
  const [selectedEventId, setSelectedEventId] = useState(eventId || '');
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  // Load all events
  const loadEvents = async () => {
    try {
      const data = await getEvents();
      setEvents(data);

      if (eventId && data.some(e => e.id === eventId)) {
        setSelectedEventId(eventId);
      } else if (!selectedEventId && data.length > 0) {
        setSelectedEventId(data[0].id);
      }
    } catch (error: any) {
      setError(error.message || 'Could not load events.');
    }
  };

  // Load attendance for the selected event
  const loadAttendance = useCallback(async () => {
    if (!selectedEventId) {
      setRecords([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      const data = await getAttendanceByEvent(selectedEventId);
      setRecords(data);
    } catch (error: any) {
      setError(error.message || 'Could not load attendance records.');
    } finally {
      setLoading(false);
    }
  }, [selectedEventId]);

  useEffect(() => {
    loadEvents();
  }, [eventId]);

  useFocusEffect(
    useCallback(() => {
      loadAttendance();
    }, [loadAttendance])
  );

  const refreshAttendance = async () => {
    setRefreshing(true);
    await loadAttendance();
    setRefreshing(false);
  };

  const presentCount = records.filter(r => r.status === 'PRESENT').length;
  const lateCount = records.filter(r => r.status === 'LATE').length;

  const statusBg = (s: string) =>
    s === 'PRESENT' ? '#D1FAE5' : s === 'LATE' ? '#FEF3C7' : '#FEE2E2';

  const statusColor = (s: string) =>
    s === 'PRESENT' ? '#047857' : s === 'LATE' ? '#B45309' : '#B91C1C';

  return (
    <View style={styles.container}>

      <Stack.Screen options={{ title: 'Event Attendance' }} />

      <Text style={styles.heading}>Attendance Records</Text>
      <Text style={styles.label}>Select Event</Text>

      {/* Event picker */}
      <FlatList
        horizontal
        data={events}
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        style={styles.eventList}
        renderItem={({ item }) => {
          const active = item.id === selectedEventId;
          return (
            <TouchableOpacity
              style={[styles.eventButton, active && styles.activeEvent]}
              onPress={() => setSelectedEventId(item.id)}
            >
              <Text style={[styles.eventButtonText, active && styles.activeEventText]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Summary */}
      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{records.length}</Text>
          <Text style={styles.summaryLabel}>Total</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={[styles.summaryNumber, { color: '#059669' }]}>{presentCount}</Text>
          <Text style={styles.summaryLabel}>Present</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={[styles.summaryNumber, { color: '#D97706' }]}>{lateCount}</Text>
          <Text style={styles.summaryLabel}>Late</Text>
        </View>
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}

      {/* Records */}
      {loading ? (
        <ActivityIndicator size="large" color="#10B981" style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={records}
          keyExtractor={item => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refreshAttendance} />
          }
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => {
            const student = getStudentInfo(item);

            return (
              <View style={styles.recordCard}>
                <View style={styles.recordHeader}>
                  <View style={{ flex: 1 }}>

                    <Text style={styles.studentName}>
                      {student.name || 'Unknown'}
                    </Text>

                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Student ID:</Text>
                      <Text style={styles.infoValue}>{student.studentId || 'N/A'}</Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Program:</Text>
                      <Text style={styles.infoValue}>{student.program || 'N/A'}</Text>
                    </View>

                  </View>

                  <View style={[styles.status, { backgroundColor: statusBg(item.status) }]}>
                    <Text style={{ fontWeight: 'bold', color: statusColor(item.status) }}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.time}>Date: {item.date}</Text>
                <Text style={styles.time}>Time: {item.time}</Text>
              </View>
            );
          }}
          ListEmptyComponent={
            <Text style={styles.empty}>No attendance records for this event yet.</Text>
          }
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', color: '#0F172A', marginBottom: 18 },
  label: { fontSize: 13, color: '#64748B', fontWeight: 'bold', marginBottom: 10 },

  eventList: { flexGrow: 0 },
  eventButton: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginRight: 8,
    alignSelf: 'flex-start',
  },
  activeEvent: { backgroundColor: '#10B981' },
  eventButtonText: { color: '#334155', fontWeight: 'bold' },
  activeEventText: { color: '#FFFFFF' },

  summaryRow: { flexDirection: 'row', gap: 8, marginVertical: 18 },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  summaryNumber: { fontSize: 22, fontWeight: 'bold', color: '#0F172A' },
  summaryLabel: { fontSize: 12, color: '#64748B' },

  recordCard: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 12, marginBottom: 12 },
  recordHeader: { flexDirection: 'row', alignItems: 'center' },
  studentName: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', marginBottom: 6 },

  infoRow: { flexDirection: 'row', marginTop: 3 },
  infoLabel: { width: 85, color: '#64748B' },
  infoValue: { color: '#0F172A', fontWeight: '600' },

  status: { padding: 8, borderRadius: 8 },
  time: { color: '#64748B', fontSize: 12, marginTop: 8 },
  empty: { textAlign: 'center', color: '#64748B', marginTop: 35 },
  error: { color: '#DC2626', marginVertical: 10 },
});