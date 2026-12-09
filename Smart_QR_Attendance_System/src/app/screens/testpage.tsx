// This page is only for testing purposes.
// I made this so I can try and use the camera button and its functionalities
// Also, I lowkey dont know how to run the page without an extra folder.
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button, ScrollView } from 'react-native';
import { supabase } from '@/services/supabase';
import { createEvent, getEvents } from '@/services/eventService';
import { useDispatch, useSelector } from 'react-redux';

import {
  fetchStudentsRequest,
  fetchStudentByIdRequest,
} from '@/redux/actions/studentActions';

import {
  recordAttendanceRequest,
  fetchAttendanceRequest
} from '@/redux/actions/attendanceActions';

import {
  fetchEventsRequest,
  createEventRequest,
  updateEventRequest,
  deleteEventRequest
} from '@/redux/actions/eventActions';

import { Palette } from '@/constants/palette';

export default function TestPage() {
  const [connectionStatus, setConnectionStatus] = useState('Testing connection...');
  const [testResult, setTestResult] = useState('');

  const dispatch = useDispatch();

  const attendanceState = useSelector(
    (state: any) => state.attendance
  );

  const eventState = useSelector(
    (state: any) => state.events
  );

  const studentState = useSelector(
    (state: any) => state.students
  );


  useEffect(() => {
    async function testConnection() {
      const { error } = await supabase
        .from('QREvent')
        .select('id')
        .limit(1);
    
      if (error) {
        setConnectionStatus(`Connection failed: ${error.message}`);
      } else {
        setConnectionStatus('Supabase connection successful!');
      }
    }

    testConnection();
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

        setTestResult(
            `Created: ${newEvent.name}\nTotal events: ${events.length}`
        );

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
        updateEventRequest(
            testEvent.id,
            {
                name: 'Redux Update Test',
                description: 'Successfully updated through Redux Saga',
            }
        )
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
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.iconWrap}>
            <Ionicons name="qr-code" size={64} color={Palette.primary} />
              </View>

               <Text style={styles.title}>Smart QR Attendance</Text>
                <Text style={styles.subtitle}>
                  Scan your class QR code and record your attendance in seconds.
                </Text>

                <Text style={{ color: '#FFFFFF', marginBottom: 20 }}>
                  {connectionStatus}
                </Text>
          
                <Link href="/screens/scan" style={styles.link}>
                    Scan
                </Link>
                <Button
                  title="Test Event Service"
                  onPress={testEventService}
                />

                <Button
                  title="Test Redux Attendance"
                  onPress={testReduxAttendance}
                />

                <Text style={{ color: '#FFFFFF', marginTop: 15 }}>
                  {attendanceState.loading
                    ? 'Recording attendance...'
                    : attendanceState.error
                    ? `Error: ${attendanceState.error}`
                    : attendanceState.result
                    ?`Result: ${attendanceState.result.result}`
                    : 'Redux attendance not tested yet.'}
                </Text>

                <Button
                  title="Test Redux Fetch Events"
                  onPress={testReduxFetchEvents}
                />

                <Text style={{ color: '#FFFFFF', marginTop: 15 }}>
                  {eventState.loading
                    ? 'Fetching events...'
                    : eventState.error
                    ? `Error: ${eventState.error}`
                    : `Retrieved ${eventState.events.length} events.`}
                </Text>

                {eventState.events.map((event: any) => (
                  <Text key={event.id} style={{ color: '#FFFFFF' }}>
                    {event.name}
                  </Text>
                ))}

                <Button
                  title="Test Redux Create Event"
                  onPress={testReduxCreateEvent}
                />

                <Button
                  title="Test Redux Update Event"
                  onPress={testReduxUpdateEvent}
                />

                <Button
                  title="Test Redux Delete Event"
                  onPress={testReduxDeleteEvent}
                />

                <Button
                  title="Test Redux Fetch Attendance"
                  onPress={testReduxFetchAttendance}
                />

                <Text>Attendance Loading: {String(attendanceState.loading)}</Text>

                <Text>Attendance Error: {attendanceState.error}</Text>

                <Text>Attendance Records: {attendanceState.records.length}</Text>

                {attendanceState.records.map((record: any) => (
                  <View key={record.id}>
                    <Text>Student ID: {record.student_id}</Text>
                    <Text>Scanned At: {record.scanned_at}</Text>
                    <Text>Attendance Date: {record.attendance_date}</Text>
                    <Text>Student Name: {record.QRStudent?.student_name ?? 'Unknown'}</Text>
                    <Text>Course: {record.QRStudent?.course ?? 'Unknown'}</Text>
                  </View>
                ))}

                <Button
                  title="Test Redux Fetch Students"
                  onPress={testReduxFetchStudents}
                />

                <Button
                  title="Test Redux Fetch Student By ID"
                  onPress={testReduxFetchStudentById}
                />

                <Text style={{ color: '#FFFFFF', marginTop: 15 }}>
                  {studentState.loading
                    ? 'Fetching students...'
                    : studentState.error
                    ? `Error: ${studentState.error}`
                    : `Retrieved ${studentState.students.length} students.`}
                </Text>

                {studentState.students.map((student: any) => (
                  <View key={student.student_id}>
                    <Text style={{ color: '#FFFFFF' }}>
                      {student.student_name}
                    </Text>
                    <Text style={{ color: '#FFFFFF' }}>
                      {student.student_id} - {student.course}
                    </Text>
                  </View>
                ))}

                <Text style={{ marginTop: 10, fontSize: 16 }}>
                  {studentState.loading
                    ? 'Fetching student...'
                    : studentState.error
                    ? `Error: ${studentState.error}`
                    : studentState.selectedStudent
                    ? `Name: ${studentState.selectedStudent.student_name}
                Student ID: ${studentState.selectedStudent.student_id}
                Course: ${studentState.selectedStudent.course}`
                    : 'No student selected or student not found.'}
                </Text>


            <Text style={{ color: '#FFFFFF', marginTop: 15 }}>
              {testResult}
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 28,
    backgroundColor: Palette.navy,
  },
  iconWrap: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: Palette.navyLight,
    borderWidth: 2,
    borderColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
    maxWidth: 320,
  },
  link: {
    backgroundColor: Palette.primary,
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 14,
    overflow: 'hidden',
  },
});