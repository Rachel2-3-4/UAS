import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import Colors from '../constants/colors';

import {
  getUser,
  removeUser
} from '../services/storage';

export default function ProfileScreen({ navigation }) {

  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {

    const data = await getUser();

    setUser(data);

  };

  const logout = () => {

    Alert.alert(

      'Logout',

      'Apakah Anda yakin ingin keluar?',

      [

        {
          text: 'Batal',
          style: 'cancel'
        },

        {

          text: 'Logout',

          style: 'destructive',

          onPress: async () => {

            await removeUser();

            navigation.replace('Login');

          }

        }

      ]

    );

  };

  return (

    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>
          Profil Pengguna
        </Text>

        <Text style={styles.label}>
          Username
        </Text>

        <Text style={styles.value}>
          {user?.username || '-'}
        </Text>

        <Text style={styles.label}>
          Aplikasi
        </Text>

        <Text style={styles.value}>
          WarungKu Digital
        </Text>

        <Text style={styles.label}>
          Versi
        </Text>

        <Text style={styles.value}>
          1.0.0
        </Text>

      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={logout}
      >

        <Text style={styles.logoutText}>
          Logout
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: Colors.background,

    justifyContent: 'center',

    padding: 20

  },

  card: {

    backgroundColor: Colors.white,

    borderRadius: 12,

    padding: 20,

    elevation: 4

  },

  title: {

    fontSize: 24,

    fontWeight: 'bold',

    color: Colors.primary,

    textAlign: 'center',

    marginBottom: 25

  },

  label: {

    fontSize: 15,

    color: Colors.subtitle,

    marginTop: 10

  },

  value: {

    fontSize: 18,

    fontWeight: 'bold',

    color: Colors.text,

    marginTop: 5

  },

  logoutButton: {

    backgroundColor: Colors.danger,

    marginTop: 30,

    padding: 15,

    borderRadius: 10

  },

  logoutText: {

    color: Colors.white,

    textAlign: 'center',

    fontSize: 18,

    fontWeight: 'bold'

  }

});