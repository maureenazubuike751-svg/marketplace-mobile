import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function InvoicesScreen() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('invoices/')
      .then(res => { setInvoices(res.data); setLoading(false); })
      .catch(() => {
        setInvoices([{ id: 1, customer: 'Aisha', amount: 45000, date: '2026-07-01', status: 'Paid' }, { id: 2, customer: 'John', amount: 30000, date: '2026-06-28', status: 'Unpaid' }]);
        setLoading(false);
      });
  }, []);
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading invoices...</Text></View>;
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📄 Invoices</Text>
      <FlatList data={invoices} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}><Text style={styles.id}>#{item.id}</Text><Text>{item.customer}</Text><Text style={styles.amount}>₦{item.amount}</Text><Text style={{ color: item.status === 'Paid' ? '#28a745' : '#e74c3c' }}>{item.status}</Text></View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  id: { fontWeight: 'bold' },
  amount: { color: '#28a745' },
});
