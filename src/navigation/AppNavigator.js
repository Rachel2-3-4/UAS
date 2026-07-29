import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import AddProductScreen from '../screens/AddProductScreen';
import CartScreen from '../screens/CartScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerTitleAlign: 'center',
        tabBarActiveTintColor: '#2E7D32',
        tabBarInactiveTintColor: '#888',

        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Katalog':
              iconName = 'storefront';
              break;
            case 'Keranjang':
              iconName = 'cart';
              break;
            case 'Riwayat':
              iconName = 'receipt';
              break;
            case 'Profil':
              iconName = 'person';
              break;
            default:
              iconName = 'ellipse';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        }
      })}
    >
      <Tab.Screen
        name="Katalog"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Keranjang"
        component={CartScreen}
      />

      <Tab.Screen
        name="Riwayat"
        component={HistoryScreen}
      />

      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerTitleAlign: 'center'
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Main"
        component={BottomTabs}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="DetailProduk"
        component={DetailScreen}
        options={{
          title: 'Detail Produk'
        }}
      />

      <Stack.Screen
        name="TambahProduk"
        component={AddProductScreen}
        options={{
          title: 'Tambah Produk'
        }}
      />
    </Stack.Navigator>
  );
}