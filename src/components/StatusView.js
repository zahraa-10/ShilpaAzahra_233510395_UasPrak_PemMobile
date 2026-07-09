import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import CustomButton from './CustomButton';

// (loading / error) sesuai Ketentuan Wajib #7, supaya aplikasi
export default function StatusView({ status, errorMessage, onRetry }) {
  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#1E3A8A" />
        <Text style={styles.text}>Sedang memuat data produk...</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.container}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.text}>{errorMessage || 'Gagal memuat data. Periksa koneksi internet Anda.'}</Text>
        {onRetry ? <CustomButton title="Coba Lagi" onPress={onRetry} style={styles.retryBtn} /> : null}
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  text: { marginTop: 12, fontSize: 14, color: '#6B7280', textAlign: 'center' },
  errorIcon: { fontSize: 40 },
  retryBtn: { marginTop: 16, paddingHorizontal: 32 },
});
