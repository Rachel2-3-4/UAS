import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet
} from 'react-native';

import Colors from '../constants/colors';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

import {
  getCart,
  saveCart,
  getHistory,
  saveHistory
} from '../services/storage';

export default function CartScreen() {

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {

    setLoading(true);

    const data = await getCart();

    setCart(data);

    setLoading(false);

  };

  const removeItem = async (id) => {

    Alert.alert(
      'Hapus Produk',
      'Hapus produk dari keranjang?',
      [
        {
          text: 'Batal'
        },
        {
          text: 'Hapus',
          onPress: async () => {

            const newCart =
              cart.filter(item => item.id !== id);

            setCart(newCart);

            await saveCart(newCart);

          }
        }
      ]
    );

  };

  const getTotal = () => {

    let total = 0;

    cart.forEach(item => {

      total += Number(item.price);

    });

    return total;

  };

  const checkout = async () => {

    if (cart.length === 0) {

      Alert.alert(
        'Keranjang Kosong',
        'Belum ada produk yang dipilih.'
      );

      return;

    }

    const history = await getHistory();

    const transaction = {

      id: Date.now().toString(),

      date: new Date().toLocaleString(),

      items: cart,

      total: getTotal()

    };

    history.push(transaction);

    await saveHistory(history);

    await saveCart([]);

    setCart([]);

    Alert.alert(
      'Berhasil',
      'Checkout berhasil.'
    );

  };

  const renderItem = ({ item }) => (

    <View style={styles.item}>

      <View style={{ flex: 1 }}>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.price}>
          Rp {Number(item.price).toLocaleString('id-ID')}
        </Text>

      </View>

      <TouchableOpacity

        style={styles.deleteButton}

        onPress={() => removeItem(item.id)}

      >

        <Text style={styles.deleteText}>
          Hapus
        </Text>

      </TouchableOpacity>

    </View>

  );

  if (loading) {

    return (
      <LoadingSpinner
        text="Memuat Keranjang..."
      />
    );

  }

  return (

    <View style={styles.container}>

      <FlatList

        data={cart}

        keyExtractor={(item) => item.id}

        renderItem={renderItem}

        ListEmptyComponent={
          <EmptyState
            message="Keranjang masih kosong."
          />
        }

      />

      {

        cart.length > 0 && (

          <View style={styles.footer}>

            <Text style={styles.total}>

              Total :

              {' '}

              Rp {getTotal().toLocaleString('id-ID')}

            </Text>

            <TouchableOpacity

              style={styles.checkoutButton}

              onPress={checkout}

            >

              <Text style={styles.checkoutText}>
                Checkout
              </Text>

            </TouchableOpacity>

          </View>

        )

      }

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 15
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text
  },

  price: {
    marginTop: 5,
    fontSize: 16,
    color: Colors.primary
  },

  deleteButton: {
    backgroundColor: Colors.danger,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8
  },

  deleteText: {
    color: Colors.white,
    fontWeight: 'bold'
  },

  footer: {
    borderTopWidth: 1,
    borderColor: Colors.border,
    paddingTop: 15,
    marginTop: 10
  },

  total: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 15
  },

  checkoutButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 10
  },

  checkoutText: {
    color: Colors.white,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'
  }

});