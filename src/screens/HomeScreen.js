import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import InputField from '../components/InputField';
import ProductCard from '../components/ProductCard';
import CategoryChip from '../components/CategoryChip';
import StatusView from '../components/StatusView';
import { fetchProducts } from '../api/productApi';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const loadProducts = useCallback(async () => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const data = await fetchProducts(100);
      setProducts(data);
      setStatus('success');
    } catch (e) {
      setErrorMessage(e.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['Semua', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        selectedCategory === 'Semua' ||
        p.category === selectedCategory;

      const matchSearch = p.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [products, search, selectedCategory]);

  if (status !== 'success') {
    return (
      <StatusView
        status={status}
        message={errorMessage}
        onRetry={loadProducts}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.title}>🛒 KampusMarket</Text>

              <Text style={styles.subtitle}>
                Temukan barang terbaik dengan harga mahasiswa
              </Text>

              <View style={styles.searchContainer}>
                <InputField
                  placeholder="Cari produk..."
                  value={search}
                  onChangeText={setSearch}
                />
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryContainer}
              >
                {categories.map((item) => (
                  <CategoryChip
                    key={item}
                    label={item}
                    selected={selectedCategory === item}
                    onPress={() => setSelectedCategory(item)}
                  />
                ))}
              </ScrollView>

              <Text style={styles.resultText}>
                {filteredProducts.length} Produk ditemukan
              </Text>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('ProductDetail', {
                product: item,
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Produk tidak ditemukan.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E3A8A',
  },

  subtitle: {
    marginTop: 5,
    marginBottom: 18,
    fontSize: 14,
    color: '#6B7280',
  },

  searchContainer: {
    marginBottom: 18,
  },

  categoryContainer: {
    paddingBottom: 10,
  },

  resultText: {
    marginTop: 14,
    marginBottom: 12,
    fontWeight: '600',
    color: '#6B7280',
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  emptyText: {
    marginTop: 40,
    textAlign: 'center',
    color: '#9CA3AF',
  },
});