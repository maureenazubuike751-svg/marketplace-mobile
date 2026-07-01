import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function DealsScreen() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('deals/')
      .then(res => {
        setDeals(res.data);
        setLoading(false);
      })
      .catch(() => {
        setDeals([
          { id: 1, customer: 'Bisi', stage: 'Lead', value: 100000 },
          { id: 2, customer: 'John', stage: 'Contacted', value: 50000 },
        ]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text>Loading deals...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📈 Sales Pipeline</Text>
      <FlatList data={deals} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.customer}>{item.customer}</Text>
          <Text style={styles.stage}>{item.stage}</Text>
          <Text style={styles.value}>₦{item.value}</Text>
        </View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  customer: { fontSize: 16, fontWeight: 'bold' },
  stage: { fontSize: 14, color: '#3498db' },
  value: { fontSize: 16, color: '#28a745' },
});
