import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
export default function HomeScreen({ navigation }) {
  const buttons = [
    { label: '📦 Products', screen: 'Products' },
    { label: '🛒 Cart', screen: 'Cart' },
    { label: '📊 Dashboard', screen: 'Dashboard' },
    { label: '💸 Expenses', screen: 'Expenses' },
    { label: '📈 Deals', screen: 'Deals' },
    { label: '📈 Analytics', screen: 'Analytics' },
    { label: '👥 Customers', screen: 'Customers' },
    { label: '🤝 Affiliates', screen: 'Affiliates' },
    { label: '🛡️ Admin', screen: 'Admin' },
    { label: '📋 CRM', screen: 'CRM' },
    { label: '📦 Orders', screen: 'Orders' },
    { label: '📋 Interest List', screen: 'InterestList' },
    { label: '📄 Invoices', screen: 'Invoices' },
  ];
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🏪 Marketplace</Text>
      <Text style={styles.subtitle}>Your business hub</Text>
      {buttons.map((btn, i) => (
        <TouchableOpacity key={i} style={styles.button} onPress={() => navigation.navigate(btn.screen)}>
          <Text style={styles.buttonText}>{btn.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  content: { padding: 20, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#2c3e50', marginTop: 20, marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#7f8c8d', marginBottom: 30 },
  button: { backgroundColor: '#3498db', padding: 15, borderRadius: 8, width: '90%', alignItems: 'center', marginVertical: 5 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});
