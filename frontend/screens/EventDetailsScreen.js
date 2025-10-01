import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../components/AuthContext';
import api from '../utils/api';

export default function EventDetailsScreen({ route }) {
  const { event } = route.params;
  const { user } = useContext(AuthContext);
  const [isAttending, setIsAttending] = useState(event.attendees.some(a => a._id === user.id));

  const handleRSVP = async () => {
    try {
      await api.post(`/events/${event._id}/rsvp`);
      setIsAttending(true);
      Alert.alert('RSVP', 'You are now attending');
    } catch (err) {
      Alert.alert('Error', 'RSVP failed');
    }
  };

  const handleCancel = async () => {
    try {
      await api.post(`/events/${event._id}/cancel-rsvp`);
      setIsAttending(false);
      Alert.alert('Cancelled', 'RSVP cancelled');
    } catch (err) {
      Alert.alert('Error', 'Failed to cancel');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text>{event.description}</Text>
      <Text>Date: {new Date(event.date).toDateString()}</Text>
      <Text>Location: {event.location}</Text>
      <Text>Club: {event.club.name}</Text>
      <Text>Attendees: {event.attendees.length}</Text>
      {isAttending ? (
        <TouchableOpacity style={styles.button} onPress={handleCancel}>
          <Text style={styles.buttonText}>Cancel RSVP</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.button} onPress={handleRSVP}>
          <Text style={styles.buttonText}>RSVP</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 10 },
  button: { backgroundColor: '#007bff', padding: 10, borderRadius: 5, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontSize: 16 },
});