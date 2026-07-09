import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// Komponen pendukung untuk fitur filter kategori (Ketentuan Wajib #4).
export default function CategoryChip({ label, selected, onPress }) {
  return (
    <TouchableOpacity style={[styles.chip, selected && styles.chipSelected]} onPress={onPress} activeOpacity={0.8}>
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  chipSelected: { backgroundColor: '#1E3A8A' },
  text: { fontSize: 13, color: '#374151', textTransform: 'capitalize' },
  textSelected: { color: '#fff', fontWeight: '600' },
});
