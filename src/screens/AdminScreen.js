import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
export default function AdminScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🛡️ Admin Dashboard</Text>
      <View style={styles.card}><Text>👥 Total Users: 45</Text></View>
      <View style={styles.card}><Text>✅ Verified Vendors: 12</Text></View>
      <View style={styles.card}><Text>⏳ Pending CAC: 3</Text></View>
      <View style={styles.card}><Text>📋 Reports: 2</Text></View>
      <View style={styles.card}><Text>⚖️ Open Disputes: 1</Text></View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
});
