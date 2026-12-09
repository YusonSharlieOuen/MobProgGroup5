import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

type Props = {
  eventName: string;
  subjectCode: string;
  date: string;
  time: string;
  room: string;
  status: string;
  onScan: () => void;
};

export default function EventCard({
  eventName,
  subjectCode,
  date,
  time,
  room,
  status,
  onScan,
}: Props) {

  const isOpen = status.toLowerCase() === 'open';

  return (
    <View style={styles.card}>

      <View style={styles.header}>
        <Text style={styles.eventName}>
          {eventName}
        </Text>

        <Text style={isOpen ? styles.open : styles.closed}>
          {status}
        </Text>
      </View>

      <Text style={styles.details}>
        Subject: {subjectCode}
      </Text>

      <Text style={styles.details}>
        Date: {date}
      </Text>

      <Text style={styles.details}>
        Time: {time}
      </Text>

      <Text style={styles.details}>
        Room: {room}
      </Text>

      <Pressable
        style={[
          styles.button,
          !isOpen && styles.disabledButton,
        ]}
        onPress={onScan}
        disabled={!isOpen}
      >
        <Text style={styles.buttonText}>
          Scan QR Code
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
    marginBottom: 15,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  eventName: {
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
  },

  details: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 5,
  },

  open: {
    color: 'green',
    fontWeight: 'bold',
  },

  closed: {
    color: 'red',
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },

  disabledButton: {
    backgroundColor: '#999999',
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});
