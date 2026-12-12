
import React, { useCallback, useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import EventCard from '@/components/EventCard';

import {
  QREvent,
  getEvents,
  deleteEvent,
} from '@/services/eventService';

export default function Dashboard() {
  const [events, setEvents] = useState<QREvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  // LOAD EVENTS
  const loadEvents = useCallback(async () => {
    try {
      const result = await getEvents();
      setEvents(result || []);
    } catch (error: any) {
      console.error('Load events error:', error);

      Alert.alert(
        'Error',
        error?.message || 'Unable to load events.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  // REFRESH EVENTS
  const handleRefresh = () => {
    setRefreshing(true);
    loadEvents();
  };

  // ADD EVENT
  const handleAddEvent = () => {
    router.push('/screens/AddEvent');
  };

  // SCAN EVENT
  const handleScan = (eventId: string) => {
    router.push({
      pathname: '/screens/scan',
      params: {
        eventId: String(eventId),
      },
    });
  };

  // VIEW ATTENDANCE
  const handleViewAttendance = (eventId: string) => {
    router.push({
      pathname: '/screens/eventAttendance',
      params: {
        eventId: String(eventId),
      },
    });
  };

  // EDIT EVENT
  const handleEdit = (eventId: string) => {
    router.push({
      pathname: '/screens/AddEvent',
      params: {
        eventId: String(eventId),
      },
    });
  };
  // PERFORM DELETE
  const performDelete = async (eventId: string) => {
    if (deleting !== null) return;

    try {
      setDeleting(eventId);

      // Delete event from Supabase.
      await deleteEvent(String(eventId));

      // Remove deleted event from the list.
      setEvents((previousEvents) =>
        previousEvents.filter(
          (event) => String(event.id) !== String(eventId)
        )
      );

      if (Platform.OS === 'web') {
        window.alert('Event deleted successfully.');
      } else {
        Alert.alert('Success', 'Event deleted successfully.');
      }
    } catch (error: any) {
      console.error('Delete event error:', error);

      const message =
        error?.message || 'Unable to delete event. Please try again.';

      if (Platform.OS === 'web') {
        window.alert(`Delete Failed\n\n${message}`);
      } else {
        Alert.alert('Delete Failed', message);
      }

      await loadEvents();
    } finally {
      setDeleting(null);
    }
  };

  // DELETE EVENT
  const handleDelete = (eventId: string, eventName: string) => {
    if (deleting !== null) return;

    // Web: Alert.alert buttons don't work, so use window.confirm
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        `Are you sure you want to delete "${eventName}"?`
      );

      if (confirmed) {
        performDelete(eventId);
      }

      return;
    }

    // Android / iOS
    Alert.alert(
      'Delete Event',
      `Are you sure you want to delete "${eventName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => performDelete(eventId),
        },
      ]
    );
  };

  // EVENT CARD
  const renderEvent = ({ item }: { item: QREvent }) => {
    const isDeleting = deleting === String(item.id);

    return (
      <View style={styles.eventWrapper}>
        <EventCard
          eventName={item.name}
          date={item.event_date}
          description={item.description || ''}
          onScan={() => handleScan(String(item.id))}
          onView={() =>
            handleViewAttendance(String(item.id))
          }
          onEdit={() =>
            handleEdit(String(item.id))
          }
          onDelete={() =>
            handleDelete(
              String(item.id),
              item.name
            )
          }
        />

        {isDeleting && (
          <View style={styles.deletingOverlay}>
            <ActivityIndicator
              size="large"
              color="#3D3B9D"
            />

            <Text style={styles.deletingText}>
              Deleting event...
            </Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#F5F6FA"
        barStyle="dark-content"
      />

      <View style={styles.container}>

        {/* DASHBOARD HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>
              Welcome, Group 5!
            </Text>

            <Text style={styles.headerTitle}>
              Smart QR Attendance
            </Text>

            <Text style={styles.headerSubtitle}>
              Manage your events and attendance.
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="qr-code-outline"
              size={30}
              color="#3D3B9D"
            />
          </View>
        </View>

        {/* EVENT SECTION */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Available Events
            </Text>

            <Text style={styles.sectionSubtitle}>
              {events.length} event
              {events.length !== 1 ? 's' : ''} available
            </Text>
          </View>

          <Pressable
            style={styles.addButton}
            onPress={handleAddEvent}
          >
            <Ionicons
              name="add"
              size={20}
              color="#FFFFFF"
            />

            <Text style={styles.addButtonText}>
              Add Event
            </Text>
          </Pressable>
        </View>

        {/* EVENT LIST */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="large"
              color="#3D3B9D"
            />

            <Text style={styles.loadingText}>
              Loading events...
            </Text>
          </View>
        ) : (
          <FlatList
            data={events}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderEvent}
            showsVerticalScrollIndicator={false}
            extraData={deleting}
            contentContainerStyle={
              events.length === 0
                ? styles.emptyList
                : styles.listContent
            }
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
                colors={['#3D3B9D']}
                tintColor="#3D3B9D"
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons
                  name="calendar-outline"
                  size={65}
                  color="#A5A4D5"
                />

                <Text style={styles.emptyTitle}>
                  No Events Yet
                </Text>

                <Text style={styles.emptySubtitle}>
                  Create your first event to start
                  recording student attendance.
                </Text>

                <Pressable
                  style={styles.emptyButton}
                  onPress={handleAddEvent}
                >
                  <Ionicons
                    name="add"
                    size={20}
                    color="#FFFFFF"
                  />

                  <Text style={styles.emptyButtonText}>
                    Create Event
                  </Text>
                </Pressable>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A1128',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#111B3D',
    padding: 22,
    borderRadius: 24,
    marginBottom: 26,
    borderWidth: 1,
    borderColor: '#26346B',
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },

  welcome: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 6,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#F5B301',
    letterSpacing: 0.3,
  },

  headerSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 6,
  },

  headerIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(245, 179, 1, 0.12)',
    borderWidth: 1.5,
    borderColor: '#F5B301',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F8FAFC',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },

  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5B301',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 999,
  },

  addButtonText: {
    color: '#0A1128',
    fontSize: 13,
    fontWeight: '800',
    marginLeft: 6,
    letterSpacing: 0.3,
  },

  listContent: {
    paddingBottom: 40,
  },

  eventWrapper: {
    marginBottom: 14,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0A1128',
  },

  loadingText: {
    marginTop: 12,
    color: '#94A3B8',
    fontSize: 14,
  },

  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 44,
    backgroundColor: '#111B3D',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#26346B',
    borderStyle: 'dashed',
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F8FAFC',
    marginTop: 16,
  },

  emptySubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 22,
  },

  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5B301',
    paddingVertical: 13,
    paddingHorizontal: 24,
    borderRadius: 999,
  },

  emptyButtonText: {
    color: '#0A1128',
    fontWeight: '800',
    marginLeft: 6,
  },

  deletingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(10, 17, 40, 0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },

  deletingText: {
    marginTop: 8,
    color: '#F5B301',
    fontWeight: '700',
  },
});