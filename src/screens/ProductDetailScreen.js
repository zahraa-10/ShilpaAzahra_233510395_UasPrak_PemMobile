import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Alert } from 'react-native';
import CustomButton from '../components/CustomButton';
import { useCart } from '../context/CartContext';

// Halaman Detail Produk (Ketentuan #1 Layout & #6 Navigasi: diakses dari Home).
export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const { addToCart, isInCart } = useCart();
  const alreadyAdded = isInCart(product.id);

  const handleAdd = () => {
    addToCart(product);
    Alert.alert('Berhasil', `${product.title} ditambahkan ke Keranjang/Wishlist.`);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.category}>{product.category} • {product.brand}</Text>

        <View style={styles.row}>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.rating}>⭐ {product.rating} ({product.stock} stok)</Text>
        </View>

        <Text style={styles.sectionTitle}>Deskripsi</Text>
        <Text style={styles.description}>{product.description}</Text>

        <CustomButton
          title={alreadyAdded ? 'Sudah di Keranjang' : 'Tambah ke Keranjang/Wishlist'}
          onPress={handleAdd}
          disabled={alreadyAdded}
          style={styles.button}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 260, backgroundColor: '#F3F4F6' },
  body: { padding: 20 },
  title: { fontSize: 20, fontWeight: '800', color: '#111827' },
  category: { fontSize: 13, color: '#6B7280', marginTop: 4, textTransform: 'capitalize' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  price: { fontSize: 22, fontWeight: '800', color: '#1E3A8A' },
  rating: { fontSize: 13, color: '#F59E0B' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#111827', marginTop: 20, marginBottom: 6 },
  description: { fontSize: 14, color: '#4B5563', lineHeight: 20 },
  button: { marginTop: 28 },
});
