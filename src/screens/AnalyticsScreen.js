import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function AnalyticsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📊 Analytics</Text>
      <View style={styles.card}><Text>📈 Sales Trend: ↑23%</Text></View>
      <View style={styles.card}><Text>👥 Top Customer: Bisi (₦100,000)</Text></View>
      <View style={styles.card}><Text>🏆 Top Product: Leather Bag</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
});
