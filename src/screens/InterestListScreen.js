import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
export default function InterestListScreen() {
  const interests = [
    { id: 1, name: 'Chioma', email: 'chioma@email.com', date: '2026-07-01' },
    { id: 2, name: 'Emeka', email: 'emeka@email.com', date: '2026-06-30' },
    { id: 3, name: 'Fatima', email: 'fatima@email.com', date: '2026-06-29' },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📋 Interest List</Text>
      <FlatList data={interests} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.email}>{item.email}</Text>
          <Text style={styles.date}>Joined: {item.date}</Text>
        </View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  name: { fontSize: 16, fontWeight: 'bold' },
  email: { color: '#7f8c8d' },
  date: { fontSize: 12, color: '#95a5a6', marginTop: 5 },
});
