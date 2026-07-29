import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import Colors from '../constants/colors';

export default function ItemCard({
  item,
  onDetail,
  onDelete,
  onAddCart
}) {
  return (
    <View style={styles.card}>

      <Image
        source={{
          uri:
            item.image ||
            'https://via.placeholder.com/150'
        }}
        style={styles.image}
      />

      <Text style={styles.name}>
        {item.name}
      </Text>

      <Text style={styles.price}>
        Rp {Number(item.price).toLocaleString('id-ID')}
      </Text>

      <View style={styles.buttonContainer}>

        <TouchableOpacity
          style={[styles.button, styles.detail]}
          onPress={onDetail}
        >
          <Text style={styles.buttonText}>
            Detail
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.cart]}
          onPress={onAddCart}
        >
          <Text style={styles.buttonText}>
            Keranjang
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.delete]}
          onPress={onDelete}
        >
          <Text style={styles.buttonText}>
            Hapus
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    elevation: 3
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 10
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10
  },

  price: {
    fontSize: 16,
    color: Colors.primary,
    marginTop: 5,
    marginBottom: 10
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  button: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 3
  },

  detail: {
    backgroundColor: Colors.primary
  },

  cart: {
    backgroundColor: Colors.secondary
  },

  delete: {
    backgroundColor: Colors.danger
  },

  buttonText: {
    color: Colors.white,
    textAlign: 'center',
    fontWeight: 'bold'
  }

});