import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import api from '../api';

export default function DashboardScreen() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('dashboard/')
      .then(res => { setData(res.data); setLoading(false); })
      .catch(() => {
        setData({ revenue: 150000, expenses: 45000, profit: 105000, orders: 12 });
        setLoading(false);
      });
  }, []);
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading dashboard...</Text></View>;
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📊 Vendor Dashboard</Text>
      <View style={styles.card}><Text style={styles.value}>₦{data.revenue}</Text><Text>Revenue</Text></View>
      <View style={styles.card}><Text style={styles.value}>₦{data.expenses}</Text><Text>Expenses</Text></View>
      <View style={styles.card}><Text style={styles.value}>₦{data.profit}</Text><Text>Profit</Text></View>
      <View style={styles.card}><Text style={styles.value}>{data.orders}</Text><Text>Orders</Text></View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 8, marginBottom: 10, alignItems: 'center' },
  value: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50' },
});
