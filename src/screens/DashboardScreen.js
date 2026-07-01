import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📊 Vendor Dashboard</Text>
      <View style={styles.stats}><Text style={styles.statValue}>₦150,000</Text><Text>Revenue</Text></View>
      <View style={styles.stats}><Text style={styles.statValue}>₦45,000</Text><Text>Expenses</Text></View>
      <View style={styles.stats}><Text style={styles.statValue}>₦105,000</Text><Text>Profit</Text></View>
      <View style={styles.stats}><Text style={styles.statValue}>12</Text><Text>Orders</Text></View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  stats: { backgroundColor: 'white', padding: 20, borderRadius: 8, marginBottom: 10, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50' },
});
