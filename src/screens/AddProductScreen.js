import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ScrollView
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import Colors from '../constants/colors';

import {
  getProducts,
  saveProducts
} from '../services/storage';

export default function AddProductScreen({ navigation }) {

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const pickImage = async () => {

    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {

      Alert.alert(
        'Izin Ditolak',
        'Aplikasi membutuhkan izin galeri.'
      );

      return;

    }

    const result =
      await ImagePicker.launchImageLibraryAsync({

        mediaTypes: ImagePicker.MediaTypeOptions.Images,

        allowsEditing: true,

        quality: 1

      });

    if (!result.canceled) {

      setImage(result.assets[0].uri);

    }

  };

  const saveProduct = async () => {

    if (
      name.trim() === '' ||
      price.trim() === '' ||
      stock.trim() === ''
    ) {

      Alert.alert(
        'Validasi',
        'Semua data wajib diisi.'
      );

      return;

    }

    const products = await getProducts();

    const newProduct = {

      id: Date.now().toString(),

      name,

      price: Number(price),

      stock: Number(stock),

      description,

      image

    };

    products.push(newProduct);

    await saveProducts(products);

    Alert.alert(
      'Berhasil',
      'Produk berhasil ditambahkan.'
    );

    navigation.goBack();

  };

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.title}>
        Tambah Produk
      </Text>

      <TextInput
        placeholder="Nama Produk"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Harga"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
        style={styles.input}
      />

      <TextInput
        placeholder="Stok"
        keyboardType="numeric"
        value={stock}
        onChangeText={setStock}
        style={styles.input}
      />

      <TextInput
        placeholder="Deskripsi"
        value={description}
        onChangeText={setDescription}
        style={[
          styles.input,
          {
            height: 100
          }
        ]}
        multiline
      />

      <TouchableOpacity
        style={styles.imageButton}
        onPress={pickImage}
      >

        <Text style={styles.imageButtonText}>
          Pilih Foto Produk
        </Text>

      </TouchableOpacity>

      {

        image !== '' && (

          <Image

            source={{
              uri: image
            }}

            style={styles.image}

          />

        )

      }

      <TouchableOpacity
        style={styles.saveButton}
        onPress={saveProduct}
      >

        <Text style={styles.saveButtonText}>
          Simpan Produk
        </Text>

      </TouchableOpacity>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: Colors.background,

    padding: 20

  },

  title: {

    fontSize: 24,

    fontWeight: 'bold',

    marginBottom: 20,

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

  imageButton: {

    backgroundColor: Colors.secondary,

    padding: 15,

    borderRadius: 10,

    marginBottom: 15

  },

  imageButtonText: {

    color: Colors.white,

    textAlign: 'center',

    fontWeight: 'bold'

  },

  image: {

    width: '100%',

    height: 220,

    borderRadius: 10,

    marginBottom: 20

  },

  saveButton: {

    backgroundColor: Colors.primary,

    padding: 16,

    borderRadius: 10,

    marginBottom: 30

  },

  saveButtonText: {

    textAlign: 'center',

    color: Colors.white,

    fontWeight: 'bold',

    fontSize: 17

  }

});