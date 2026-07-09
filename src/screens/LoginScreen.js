import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import { isNotEmpty } from '../utils/validators';

// Ketentuan Wajib #5 (Form) + #6 (Navigasi): mengecek kelengkapan data
// sebelum login, dan menjadi gerbang sebelum masuk ke menu utama (tab).
export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!isNotEmpty(username)) newErrors.username = 'Username wajib diisi';
    if (!isNotEmpty(password)) newErrors.password = 'Password wajib diisi';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    setApiError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login(username.trim(), password);
    } catch (e) {
      setApiError(e.message || 'Username atau password salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.logo}>🛒 KampusMarket</Text>
        <Text style={styles.subtitle}>Masuk untuk mulai jual-beli barang bekas kampus</Text>

        <InputField
          label="Username"
          value={username}
          onChangeText={setUsername}
          placeholder="Masukkan username"
          error={errors.username}
        />
        <InputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Masukkan password"
          secureTextEntry
          error={errors.password}
        />

        {apiError ? <Text style={styles.apiError}>{apiError}</Text> : null}

        <CustomButton title="Masuk" onPress={handleLogin} loading={loading} />

        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Belum punya akun? </Text>
          <Text style={styles.registerLink} onPress={() => navigation.navigate('Register')}>
            Daftar
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fff' },
  container: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  logo: { fontSize: 28, fontWeight: '800', color: '#1E3A8A', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#6B7280', textAlign: 'center', marginBottom: 32 },
  apiError: { color: '#DC2626', textAlign: 'center', marginBottom: 12 },
  hint: { fontSize: 12, color: '#9CA3AF', textAlign: 'center', marginTop: 16, lineHeight: 18 },
  registerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  registerText: { color: '#6B7280', fontSize: 14 },
  registerLink: { color: '#1E3A8A', fontWeight: '700', fontSize: 14 },
});
