import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView
} from 'react-native';

import Colors from '../constants/colors';
import { getCart, saveCart } from '../services/storage';

export default function DetailScreen({ route }) {

  const { product } = route.params;

  const addToCart = async () => {

    try {

      const cart = await getCart();

      const newCart = [...cart, product];

      await saveCart(newCart);

      Alert.alert(
        'Berhasil',
        `${product.name} berhasil ditambahkan ke keranjang.`
      );

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Error',
        'Gagal menambahkan ke keranjang.'
      );

    }

  };

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          Rp {Number(product.price).toLocaleString('id-ID')}
        </Text>

        <Text style={styles.stock}>
          Stok : {product.stock}
        </Text>

        <Text style={styles.descriptionTitle}>
          Deskripsi
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={addToCart}
        >
          <Text style={styles.buttonText}>
            Tambah ke Keranjang
          </Text>
        </TouchableOpacity>

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background
  },

  image: {
    width: '100%',
    height: 280
  },

  content: {
    padding: 20
  },

  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.text
  },

  price: {
    fontSize: 22,
    color: Colors.primary,
    marginTop: 10,
    fontWeight: 'bold'
  },

  stock: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.subtitle
  },

  descriptionTitle: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text
  },

  description: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.subtitle
  },

  button: {
    marginTop: 30,
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10
  },

  buttonText: {
    color: Colors.white,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'
  }

});