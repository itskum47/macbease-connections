import React, { useState, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../components/AuthContext';
import api from '../utils/api';

export default function ClubDetailsScreen({ route }) {
  const { club } = route.params;
  const { user } = useContext(AuthContext);
  const [isMember, setIsMember] = useState(club.members.some(m => m._id === user.id));

  const handleJoin = async () => {
    try {
      await api.post(`/clubs/${club._id}/join`);
      setIsMember(true);
      Alert.alert('Joined', 'You have joined the club');
    } catch (err) {
      Alert.alert('Error', 'Failed to join');
    }
  };

  const handleLeave = async () => {
    try {
      await api.post(`/clubs/${club._id}/leave`);
      setIsMember(false);
      Alert.alert('Left', 'You have left the club');
    } catch (err) {
      Alert.alert('Error', 'Failed to leave');
    }
  };

  const renderMember = ({ item }) => (
    <Text style={styles.member}>{item.name}</Text>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{club.name}</Text>
      <Text>{club.description}</Text>
      <Text>Created by: {club.createdBy.name}</Text>
      <Text style={styles.section}>Members</Text>
      <FlatList
        data={club.members}
        renderItem={renderMember}
        keyExtractor={(item) => item._id}
      />
      {isMember ? (
        <TouchableOpacity style={styles.button} onPress={handleLeave}>
          <Text style={styles.buttonText}>Leave Club</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.button} onPress={handleJoin}>
          <Text style={styles.buttonText}>Join Club</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity style={styles.chatButton} onPress={() => navigation.navigate('Chat', { club })}>
        <Text style={styles.buttonText}>Chat</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 10 },
  section: { fontSize: 18, marginVertical: 10 },
  member: { padding: 5 },
  button: { backgroundColor: '#007bff', padding: 10, borderRadius: 5, alignItems: 'center', marginTop: 20 },
  chatButton: { backgroundColor: '#28a745', padding: 10, borderRadius: 5, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 16 },
});