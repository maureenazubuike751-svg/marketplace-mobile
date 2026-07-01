import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function CustomersScreen() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('customers/')
      .then(res => { setCustomers(res.data); setLoading(false); })
      .catch(() => {
        setCustomers([{ id: 1, name: 'Aisha', email: 'aisha@email.com', spent: 45000 }, { id: 2, name: 'John', email: 'john@email.com', spent: 30000 }]);
        setLoading(false);
      });
  }, []);
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading customers...</Text></View>;
  return (
    <View style={styles.container}>
      <Text style={styles.header}>👥 Customers</Text>
      <FlatList data={customers} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}><Text style={styles.name}>{item.name}</Text><Text>{item.email}</Text><Text style={styles.spent}>₦{item.spent}</Text></View>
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
  spent: { fontSize: 16, color: '#28a745' },
});
