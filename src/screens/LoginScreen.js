import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import Colors from '../constants/colors';
import { saveUser } from '../services/storage';

export default function LoginScreen({ navigation }) {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {

    if (username.trim() === '') {
      Alert.alert('Error', 'Username tidak boleh kosong');
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Error',
        'Password minimal 6 karakter'
      );
      return;
    }

    const user = {
      username
    };

    await saveUser(user);

    navigation.replace('Main');
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Warung Digital
      </Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={login}
      >
        <Text style={styles.buttonText}>
          LOGIN
        </Text>
      </TouchableOpacity>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: Colors.background
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: Colors.primary
  },

  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15
  },

  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10
  },

  buttonText: {
    textAlign: 'center',
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold'
  }

});