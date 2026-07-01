import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function CRMScreen() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('leads/')
      .then(res => {
        setLeads(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLeads([
          { id: 1, name: 'Chioma', status: 'New', score: 85 },
          { id: 2, name: 'Emeka', status: 'Contacted', score: 70 },
          { id: 3, name: 'Fatima', status: 'Qualified', score: 95 },
        ]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text>Loading leads...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📋 CRM - Leads</Text>
      <FlatList data={leads} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.status}>{item.status}</Text>
          <Text style={styles.score}>Score: {item.score}</Text>
        </View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  status: { fontSize: 14, color: '#3498db' },
  score: { fontSize: 14, color: '#28a745' },
});
