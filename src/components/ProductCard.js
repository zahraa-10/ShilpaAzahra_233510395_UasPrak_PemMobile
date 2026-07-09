import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet, useWindowDimensions } from 'react-native';

// Komponen reusable #3: kartu produk dipakai berulang di FlatList Katalog Produk.
export default function ProductCard({ product, onPress }) {
  const { width } = useWindowDimensions();
  const cardWidth = width > 500 ? (width - 60) / 3 : (width - 48) / 2;

  return (
    <TouchableOpacity style={[styles.card, { width: cardWidth }]} onPress={onPress} activeOpacity={0.85}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.category}>{product.category}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.rating}>⭐ {product.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  image: { width: '100%', height: 120, backgroundColor: '#F3F4F6' },
  info: { padding: 10 },
  title: { fontSize: 13, fontWeight: '600', color: '#111827', minHeight: 34 },
  category: { fontSize: 11, color: '#6B7280', marginTop: 2, textTransform: 'capitalize' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  price: { fontSize: 14, fontWeight: '700', color: '#1E3A8A' },
  rating: { fontSize: 12, color: '#F59E0B' },
});
