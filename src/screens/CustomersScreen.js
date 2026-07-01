import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
export default function CustomersScreen() {
  const customers = [
    { id: 1, name: 'Aisha', email: 'aisha@email.com', spent: 45000 },
    { id: 2, name: 'John', email: 'john@email.com', spent: 30000 },
    { id: 3, name: 'Bisi', email: 'bisi@email.com', spent: 100000 },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.header}>👥 Customers</Text>
      <FlatList data={customers} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.email}>{item.email}</Text>
          <Text style={styles.spent}>₦{item.spent}</Text>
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
  email: { color: '#7f8c8d' },
  spent: { fontSize: 16, color: '#28a745', marginTop: 5 },
});
