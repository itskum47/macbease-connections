import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { AuthContext } from '../components/AuthContext';
import api from '../utils/api';

export default function HomeScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);
  const [clubs, setClubs] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [clubsRes, eventsRes] = await Promise.all([
        api.get('/clubs'),
        api.get('/events'),
      ]);
      setClubs(clubsRes.data);
      setEvents(eventsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderClub = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('ClubDetails', { club: item })}>
      <Text style={styles.title}>{item.name}</Text>
      <Text>{item.description}</Text>
    </TouchableOpacity>
  );

  const renderEvent = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('EventDetails', { event: item })}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>{new Date(item.date).toDateString()}</Text>
      <Text>{item.club.name}</Text>
    </TouchableOpacity>
  );

  if (loading) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome, {user?.name}</Text>
      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
      <Text style={styles.section}>Clubs</Text>
      <FlatList
        data={clubs}
        renderItem={renderClub}
        keyExtractor={(item) => item._id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
      <Text style={styles.section}>Upcoming Events</Text>
      <FlatList
        data={events}
        renderItem={renderEvent}
        keyExtractor={(item) => item._id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 20, marginBottom: 10 },
  logout: { alignSelf: 'flex-end', marginBottom: 20 },
  logoutText: { color: 'red' },
  section: { fontSize: 18, marginVertical: 10 },
  item: { padding: 10, margin: 5, backgroundColor: '#f0f0f0', borderRadius: 5, minWidth: 200 },
  title: { fontWeight: 'bold' },
});