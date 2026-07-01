import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
export default function InvoicesScreen() {
  const invoices = [
    { id: 1, customer: 'Aisha', amount: 45000, date: '2026-07-01', status: 'Paid' },
    { id: 2, customer: 'John', amount: 30000, date: '2026-06-28', status: 'Unpaid' },
    { id: 3, customer: 'Bisi', amount: 100000, date: '2026-06-25', status: 'Paid' },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📄 Invoices</Text>
      <FlatList data={invoices} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.id}>Invoice #{item.id}</Text>
          <Text style={styles.customer}>{item.customer}</Text>
          <Text style={styles.amount}>₦{item.amount}</Text>
          <Text style={[styles.status, { color: item.status === 'Paid' ? '#28a745' : '#e74c3c' }]}>{item.status}</Text>
        </View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  id: { fontSize: 14, fontWeight: 'bold', color: '#2c3e50' },
  customer: { fontSize: 16 },
  amount: { fontSize: 18, fontWeight: 'bold', color: '#28a745', marginTop: 5 },
  status: { fontSize: 14, fontWeight: 'bold', marginTop: 5 },
});
