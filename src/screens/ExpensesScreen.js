import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function ExpensesScreen() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('expenses/')
      .then(res => {
        setExpenses(res.data);
        setLoading(false);
      })
      .catch(() => {
        setExpenses([
          { id: 1, category: 'Rent', amount: 50000 },
          { id: 2, category: 'Utilities', amount: 10000 },
          { id: 3, category: 'Salaries', amount: 30000 },
        ]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text>Loading expenses...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>💸 Expenses</Text>
      <FlatList data={expenses} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.amount}>₦{item.amount}</Text>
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
  category: { fontSize: 16, fontWeight: 'bold' },
  amount: { fontSize: 16, color: '#e74c3c' },
});
