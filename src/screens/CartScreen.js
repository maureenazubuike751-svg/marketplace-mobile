import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
export default function CartScreen() {
  const [items] = useState([
    { id: 1, name: 'Leather Bag', qty: 1, price: 10000 },
    { id: 2, name: 'Handmade Shoes', qty: 2, price: 15000 },
  ]);
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return (
    <View style={styles.container}>
      <FlatList data={items} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}><Text>{item.name} x{item.qty}</Text><Text>₦{item.price * item.qty}</Text></View>
      )} />
      <View style={styles.total}><Text style={styles.totalText}>Total: ₦{total}</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  card: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  total: { padding: 20, backgroundColor: 'white', borderRadius: 8, marginTop: 10 },
  totalText: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
});
