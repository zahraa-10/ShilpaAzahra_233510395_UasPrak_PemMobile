import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { isNotEmpty, isValidEmail, isValidPassword } from '../utils/validators';
import { registerUser } from '../api/productApi';

// Ketentuan Wajib #5 (Form): mengecek kelengkapan nama, format email,
// dan panjang password sebelum data dikirim ke API.
export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!isNotEmpty(name)) newErrors.name = 'Nama wajib diisi';
    if (!isValidEmail(email)) newErrors.email = 'Format email tidak valid';
    if (!isValidPassword(password)) newErrors.password = 'Password minimal 6 karakter';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Konfirmasi password tidak cocok';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      await registerUser({ firstName: name, email, password });
      Alert.alert('Berhasil', 'Akun berhasil dibuat (simulasi). Silakan login.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (e) {
      Alert.alert('Gagal', e.message || 'Gagal mendaftar, coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Daftar Akun</Text>
      <Text style={styles.subtitle}>Bergabung dengan KampusMarket</Text>

      <InputField
        label="Nama Lengkap"
        value={name}
        onChangeText={setName}
        placeholder="Nama kamu"
        error={errors.name}
        autoCapitalize="words"
      />
      <InputField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="nama@email.com"
        keyboardType="email-address"
        error={errors.email}
      />
      <InputField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="Minimal 6 karakter"
        secureTextEntry
        error={errors.password}
      />
      <InputField
        label="Konfirmasi Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Ulangi password"
        secureTextEntry
        error={errors.confirmPassword}
      />

      <CustomButton title="Daftar" onPress={handleRegister} loading={loading} />

      <Text style={styles.backText} onPress={() => navigation.navigate('Login')}>
        Sudah punya akun? Masuk
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: '#1E3A8A', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#6B7280', textAlign: 'center', marginBottom: 24 },
  backText: { color: '#1E3A8A', fontWeight: '600', textAlign: 'center', marginTop: 20 },
});
