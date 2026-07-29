import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet
} from 'react-native';

import Colors from '../constants/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

import { getHistory } from '../services/storage';

export default function HistoryScreen() {

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {

    setLoading(true);

    try {

      const data = await getHistory();

      setHistory(data);

    } catch (error) {

      console.log(error);

    }

    setLoading(false);

  };

  const renderItem = ({ item }) => (

    <View style={styles.card}>

      <Text style={styles.id}>
        ID Transaksi : {item.id}
      </Text>

      <Text style={styles.date}>
        Tanggal : {item.date}
      </Text>

      <Text style={styles.total}>
        Total :
        {' '}
        Rp {Number(item.total).toLocaleString('id-ID')}
      </Text>

      <Text style={styles.itemCount}>
        Jumlah Produk :
        {' '}
        {item.items.length}
      </Text>

    </View>

  );

  if (loading) {

    return (
      <LoadingSpinner text="Memuat Riwayat..." />
    );

  }

  return (

    <View style={styles.container}>

      <FlatList

        data={history}

        keyExtractor={(item) => item.id}

        renderItem={renderItem}

        showsVerticalScrollIndicator={false}

        ListEmptyComponent={
          <EmptyState
            message="Belum ada riwayat transaksi."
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
    padding: 15
  },

  card: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 3
  },

  id: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text
  },

  date: {
    marginTop: 8,
    color: Colors.subtitle,
    fontSize: 15
  },

  total: {
    marginTop: 10,
    fontSize: 18,
    color: Colors.primary,
    fontWeight: 'bold'
  },

  itemCount: {
    marginTop: 8,
    fontSize: 15,
    color: Colors.text
  }

});