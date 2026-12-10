
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import { Palette, Shadow } from '@/constants/palette';

interface Props {
  eventName: string;
  date: string;
  description?: string | null;
  onScan: () => void;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function EventCard({
  eventName,
  date,
  description,
  onScan,
  onView,
  onEdit,
  onDelete,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.eventName}>{eventName}</Text>

      <Text style={styles.date}>{date}</Text>

      {!!description && (
        <Text style={styles.description}>
          {description}
        </Text>
      )}

      <View style={styles.row}>
        <Pressable style={styles.scanButton} onPress={onScan}>
          <Text style={styles.scanText}>Scan QR</Text>
        </Pressable>

        <Pressable style={styles.viewButton} onPress={onView}>
          <Text style={styles.buttonText}>Attendance</Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Pressable style={styles.editButton} onPress={onEdit}>
          <Text style={styles.buttonText}>Edit</Text>
        </Pressable>

        <Pressable style={styles.deleteButton} onPress={onDelete}>
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    ...Shadow,
  },
  eventName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Palette.primary,
  },
  date: {
    fontSize: 14,
    color: '#777777',
    marginTop: 7,
  },
  description: {
    fontSize: 14,
    color: '#555555',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 13,
  },
  scanButton: {
    flex: 1,
    backgroundColor: Palette.primary,
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  scanText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  viewButton: {
    flex: 1,
    backgroundColor: '#EEEEF7',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButton: {
    flex: 1,
    backgroundColor: '#E8E8F5',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: Palette.primary,
    fontWeight: '600',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#FCE8E8',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteText: {
    color: '#D9534F',
    fontWeight: '600',
  },
});
