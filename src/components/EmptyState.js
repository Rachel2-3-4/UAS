import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../constants/colors';

export default function EmptyState({
  message = 'Belum ada data.'
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📦</Text>

      <Text style={styles.text}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },

  icon: {
    fontSize: 50,
    marginBottom: 10
  },

  text: {
    fontSize: 16,
    color: Colors.subtitle,
    textAlign: 'center'
  }
});