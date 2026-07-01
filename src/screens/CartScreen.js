import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function CartScreen() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('cart/')
      .then(res => { setCart(res.data); setLoading(false); })
      .catch(() => {
        setCart([{ id: 1, name: 'Leather Bag', qty: 1, price: 10000 }, { id: 2, name: 'Handmade Shoes', qty: 2, price: 15000 }]);
        setLoading(false);
      });
  }, []);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading cart...</Text></View>;
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛒 Cart</Text>
      <FlatList data={cart} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}><Text>{item.name} x{item.qty}</Text><Text>₦{item.price * item.qty}</Text></View>
      )} />
      <View style={styles.total}><Text style={styles.totalText}>Total: ₦{total}</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  total: { padding: 20, backgroundColor: 'white', borderRadius: 8, marginTop: 10 },
  totalText: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
});
