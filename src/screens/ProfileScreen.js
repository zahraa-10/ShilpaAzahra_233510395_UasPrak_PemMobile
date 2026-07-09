import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';

// Tab Profil (Ketentuan #6 Navigasi), menampilkan data user hasil login
// dan tombol logout untuk kembali ke Auth Stack.
export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Image
          source={{ uri: user?.image || 'https://dummyjson.com/icon/user/128' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.username}>@{user?.username}</Text>

        <CustomButton title="Keluar" onPress={logout} variant="outline" style={styles.logoutBtn} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },

  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },

  name: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },

  email: {
    marginTop: 6,
    fontSize: 15,
    color: '#6B7280',
  },

  username: {
    marginTop: 4,
    fontSize: 14,
    color: '#9CA3AF',
  },

  logoutBtn: {
    width: '100%',
    marginTop: 40,
  },
});