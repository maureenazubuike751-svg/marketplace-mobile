import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import api from '../api';

export default function AnalyticsScreen() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('analytics/')
      .then(res => { setData(res.data); setLoading(false); })
      .catch(() => {
        setData({ trend: '+23%', topCustomer: 'Bisi', topProduct: 'Leather Bag' });
        setLoading(false);
      });
  }, []);
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading analytics...</Text></View>;
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📊 Analytics</Text>
      <View style={styles.card}><Text>📈 Sales Trend: {data.trend}</Text></View>
      <View style={styles.card}><Text>👥 Top Customer: {data.topCustomer}</Text></View>
      <View style={styles.card}><Text>🏆 Top Product: {data.topProduct}</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
});
