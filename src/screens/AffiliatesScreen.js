import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
export default function AffiliatesScreen() {
  const affiliates = [
    { id: 1, name: 'Mary', code: 'MARY123', signups: 5, earned: 25000 },
    { id: 2, name: 'Peter', code: 'PETER456', signups: 3, earned: 15000 },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🤝 Affiliates</Text>
      <FlatList data={affiliates} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.code}>Code: {item.code}</Text>
          <Text>Signups: {item.signups} | Earned: ₦{item.earned}</Text>
        </View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  code: { color: '#3498db' },
});
