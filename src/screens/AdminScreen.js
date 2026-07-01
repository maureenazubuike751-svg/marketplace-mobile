import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import api from '../api';

export default function AdminScreen() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('admin-stats/')
      .then(res => { setData(res.data); setLoading(false); })
      .catch(() => {
        setData({ totalUsers: 45, verifiedVendors: 12, pendingCAC: 3, reports: 2, openDisputes: 1 });
        setLoading(false);
      });
  }, []);
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading admin stats...</Text></View>;
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🛡️ Admin Dashboard</Text>
      <View style={styles.card}><Text>👥 Total Users: {data.totalUsers}</Text></View>
      <View style={styles.card}><Text>✅ Verified Vendors: {data.verifiedVendors}</Text></View>
      <View style={styles.card}><Text>⏳ Pending CAC: {data.pendingCAC}</Text></View>
      <View style={styles.card}><Text>📋 Reports: {data.reports}</Text></View>
      <View style={styles.card}><Text>⚖️ Open Disputes: {data.openDisputes}</Text></View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
});
