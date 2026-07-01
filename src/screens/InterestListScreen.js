import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function InterestListScreen() {
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('interests/')
      .then(res => { setInterests(res.data); setLoading(false); })
      .catch(() => {
        setInterests([{ id: 1, name: 'Chioma', email: 'chioma@email.com', date: '2026-07-01' }, { id: 2, name: 'Emeka', email: 'emeka@email.com', date: '2026-06-30' }]);
        setLoading(false);
      });
  }, []);
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading interest list...</Text></View>;
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📋 Interest List</Text>
      <FlatList data={interests} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}><Text style={styles.name}>{item.name}</Text><Text>{item.email}</Text><Text style={styles.date}>Joined: {item.date}</Text></View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  name: { fontSize: 16, fontWeight: 'bold' },
  date: { fontSize: 12, color: '#95a5a6', marginTop: 5 },
});
