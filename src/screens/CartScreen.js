import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation }) {
  const { cartItems, removeFromCart } = useCart();

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.headerTitle}>🛒 Keranjang / Wishlist</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('ProductDetail', {
                product: item,
              })
            }
          >
            <Image
              source={{ uri: item.thumbnail }}
              style={styles.thumb}
            />

            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle} numberOfLines={1}>
                {item.title}
              </Text>

              <Text style={styles.itemPrice}>
                ${item.price}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => removeFromCart(item.id)}
            >
              <Text style={styles.remove}>Hapus</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Belum ada produk di keranjang.
          </Text>
        }
      />

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.totalLabel}>Total</Text>

          <Text style={styles.totalValue}>
            ${total.toFixed(2)}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E3A8A',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 16,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  thumb: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },

  itemInfo: {
    flex: 1,
    marginLeft: 14,
  },

  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },

  itemPrice: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: '800',
    color: '#2563EB',
  },

  remove: {
    color: '#EF4444',
    fontWeight: '700',
  },

  emptyText: {
    marginTop: 80,
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 15,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },

  totalLabel: {
    fontSize: 17,
    fontWeight: '700',
  },

  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2563EB',
  },
});