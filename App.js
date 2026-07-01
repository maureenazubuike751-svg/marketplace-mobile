import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import CartScreen from './src/screens/CartScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ExpensesScreen from './src/screens/ExpensesScreen';
import DealsScreen from './src/screens/DealsScreen';
import AnalyticsScreen from './src/screens/AnalyticsScreen';
import CustomersScreen from './src/screens/CustomersScreen';
import AffiliatesScreen from './src/screens/AffiliatesScreen';
import AdminScreen from './src/screens/AdminScreen';
import CRMScreen from './src/screens/CRMScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import InterestListScreen from './src/screens/InterestListScreen';
import InvoicesScreen from './src/screens/InvoicesScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Marketplace' }} />
        <Stack.Screen name="Products" component={ProductsScreen} options={{ title: 'Products' }} />
        <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Cart' }} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Vendor Dashboard' }} />
        <Stack.Screen name="Expenses" component={ExpensesScreen} options={{ title: 'Expenses' }} />
        <Stack.Screen name="Deals" component={DealsScreen} options={{ title: 'Sales Pipeline' }} />
        <Stack.Screen name="Analytics" component={AnalyticsScreen} options={{ title: 'Analytics' }} />
        <Stack.Screen name="Customers" component={CustomersScreen} options={{ title: 'Customers' }} />
        <Stack.Screen name="Affiliates" component={AffiliatesScreen} options={{ title: 'Affiliates' }} />
        <Stack.Screen name="Admin" component={AdminScreen} options={{ title: 'Admin' }} />
        <Stack.Screen name="CRM" component={CRMScreen} options={{ title: 'CRM' }} />
        <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: 'Orders' }} />
        <Stack.Screen name="InterestList" component={InterestListScreen} options={{ title: 'Interest List' }} />
        <Stack.Screen name="Invoices" component={InvoicesScreen} options={{ title: 'Invoices' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
