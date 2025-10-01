import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { AuthContext } from '../components/AuthContext';
import api from '../utils/api';

export default function ChatScreen({ route }) {
  const { club } = route.params;
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await api.get(`/chat/${club._id}`);
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = async () => {
    if (!content.trim()) return;
    try {
      await api.post(`/chat/${club._id}`, { content });
      setContent('');
      fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  const renderMessage = ({ item }) => (
    <View style={styles.message}>
      <Text style={styles.sender}>{item.sender.name}:</Text>
      <Text>{item.content}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat - {club.name}</Text>
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item._id}
        style={styles.messages}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={content}
          onChangeText={setContent}
          placeholder="Type a message"
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  messages: { flex: 1 },
  message: { padding: 5, marginVertical: 2, backgroundColor: '#f0f0f0', borderRadius: 5 },
  sender: { fontWeight: 'bold' },
  inputContainer: { flexDirection: 'row', marginTop: 10 },
  input: { flex: 1, borderWidth: 1, padding: 10, borderRadius: 5 },
  sendButton: { backgroundColor: '#007bff', padding: 10, borderRadius: 5, marginLeft: 10 },
  sendText: { color: '#fff' },
});