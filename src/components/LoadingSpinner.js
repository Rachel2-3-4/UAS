import React from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Text
} from 'react-native';

import Colors from '../constants/colors';

export default function LoadingSpinner({
  text = 'Memuat data...'
}) {
  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="large"
        color={Colors.primary}
      />

      <Text style={styles.text}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background
  },

  text: {
    marginTop: 15,
    fontSize: 16,
    color: Colors.subtitle
  }
});