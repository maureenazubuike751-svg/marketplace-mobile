import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('orders/')
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(() => {
        setOrders([
          { id: 1, customer: 'Aisha', total: 45000, status: 'Shipped' },
          { id: 2, customer: 'John', total: 30000, status: 'Delivered' },
        ]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text>Loading orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📦 Orders</Text>
      <FlatList data={orders} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.customer}>#{item.id} - {item.customer}</Text>
          <Text style={styles.total}>₦{item.total}</Text>
          <Text style={styles.status}>{item.status}</Text>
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
  customer: { fontSize: 16, fontWeight: 'bold' },
  total: { fontSize: 16, color: '#28a745' },
  status: { fontSize: 14, color: '#3498db' },
});
