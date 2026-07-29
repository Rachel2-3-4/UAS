import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet
} from 'react-native';

import ItemCard from '../components/ItemCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

import dummyProducts from '../data/dummyProducts';

import {
  getProducts,
  saveProducts
} from '../services/storage';

import Colors from '../constants/colors';

export default function HomeScreen({ navigation }) {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {

    const unsubscribe = navigation.addListener('focus', () => {
      loadProducts();
    });

    return unsubscribe;

  }, [navigation]);

  const loadProducts = async () => {

    setLoading(true);

    try {

      const savedProducts = await getProducts();

      if (savedProducts.length === 0) {

        await saveProducts(dummyProducts);

        setProducts(dummyProducts);

      } else {

        setProducts(savedProducts);

      }

    } catch (error) {

      console.log(error);

    }

    setLoading(false);

  };

  const deleteProduct = (id) => {

    Alert.alert(

      'Hapus Produk',

      'Apakah Anda yakin ingin menghapus produk ini?',

      [

        {
          text: 'Batal'
        },

        {

          text: 'Hapus',

          onPress: async () => {

            const newProducts =
              products.filter(item => item.id !== id);

            setProducts(newProducts);

            await saveProducts(newProducts);

          }

        }

      ]

    );

  };

  const renderItem = ({ item }) => (

    <ItemCard

      item={item}

      onDetail={() =>
        navigation.navigate(
          'DetailProduk',
          {
            product: item
          }
        )
      }

      onDelete={() =>
        deleteProduct(item.id)
      }

      onAddCart={() =>

        Alert.alert(
          'Keranjang',
          'Fitur akan dibuat pada CartScreen'
        )

      }

    />

  );

  if (loading) {

    return (
      <LoadingSpinner
        text="Memuat Produk..."
      />
    );

  }

  return (

    <View style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.title}>
          Katalog Produk
        </Text>

        <TouchableOpacity

          style={styles.addButton}

          onPress={() =>
            navigation.navigate(
              'TambahProduk'
            )
          }

        >

          <Text style={styles.addButtonText}>
            +
          </Text>

        </TouchableOpacity>

      </View>

      <FlatList

        data={products}

        keyExtractor={(item) => item.id}

        renderItem={renderItem}

        showsVerticalScrollIndicator={false}

        ListEmptyComponent={

          <EmptyState

            message="Belum ada produk"

          />

        }

      />

    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 15,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  addButton: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  addButtonText: {
    color: Colors.white,
    fontSize: 28,
    fontWeight: 'bold',
  },
});