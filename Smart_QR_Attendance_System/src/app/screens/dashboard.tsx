import React from 'react';
import { router } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import EventCard from '@/components/EventCard';

export default function DashboardScreen() {

  // Temporary sample events
  const sampleEvents = [
    {
      id: '1',
      eventName: 'Mobile Programming',
      subjectCode: 'IT315',
      date: 'December 9, 2026',
      time: '9:00 AM',
      room: 'Computer Laboratory',
      status: 'Open',
    },
    {
      id: '2',
      eventName: 'Elective',
      subjectCode: 'CampusLink',
      date: 'December 9, 2026',
      time: '1:00 PM',
      room: 'Laboratory 2',
      status: 'Open',
    },
  ];

  // Navigate to QR Scanner
  function openScanner() {
    router.push('/screens/scan');
  }

  // Navigate to Attendance History
  function openAttendanceHistory() {
    router.push('/screens/AttendanceHistory');
  }

  return (
    <View style={styles.container}>

      <FlatList
        data={sampleEvents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}

        // Dashboard Header
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>
              Smart QR Attendance
            </Text>

            <Text style={styles.welcome}>
              Welcome, Group 5!
            </Text>

            <Pressable
              style={styles.historyButton}
              onPress={openAttendanceHistory}
            >
              <Text style={styles.buttonText}>
                View Attendance History
              </Text>
            </Pressable>

            <Text style={styles.sectionTitle}>
              Available Events
            </Text>
          </View>
        }

        // Display reusable EventCard components
        renderItem={({ item }) => (
          <EventCard
            eventName={item.eventName}
            subjectCode={item.subjectCode}
            date={item.date}
            time={item.time}
            room={item.room}
            status={item.status}
            onScan={openScanner}
          />
        )}

        // Display when there are no events
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No available events right now.
          </Text>
        }
      />

    </View>
  );
}

// Dashboard Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FA',
  },

  listContent: {
    padding: 20,
    paddingBottom: 30,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#142B50',
    marginTop: 20,
  },

  welcome: {
    fontSize: 17,
    textAlign: 'center',
    color: '#64748B',
    marginTop: 8,
    marginBottom: 20,
  },

  historyButton: {
    backgroundColor: '#142B50',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#142B50',
    marginTop: 25,
    marginBottom: 15,
  },

  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 25,
  },
});
