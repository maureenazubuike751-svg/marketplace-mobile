import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import api from '../api';

export default function AffiliatesScreen() {
  const [affiliates, setAffiliates] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('affiliates/')
      .then(res => { setAffiliates(res.data); setLoading(false); })
      .catch(() => {
        setAffiliates([{ id: 1, name: 'Mary', code: 'MARY123', signups: 5, earned: 25000 }, { id: 2, name: 'Peter', code: 'PETER456', signups: 3, earned: 15000 }]);
        setLoading(false);
      });
  }, []);
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3498db" /><Text>Loading affiliates...</Text></View>;
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🤝 Affiliates</Text>
      <FlatList data={affiliates} keyExtractor={item => item.id.toString()} renderItem={({ item }) => (
        <View style={styles.card}><Text style={styles.name}>{item.name}</Text><Text>Code: {item.code}</Text><Text>Signups: {item.signups} | ₦{item.earned}</Text></View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
});
