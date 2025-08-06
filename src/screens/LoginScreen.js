import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-toast-message';
import api, { setAuthToken } from '../api/client';
import colors from '../theme/colors';
import styles from '../theme/style';


export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await api.post('/login', { email, password });
      const token = res.data.token;
      await AsyncStorage.setItem('authToken', token); 
      setAuthToken(token);
      Toast.show({
        type: 'success',
        text1: 'Login Berhasil',
        text2: 'Selamat datang kembali!',
        position: 'top'
      });
      navigation.replace('Notes');
    } catch (error) {
        if (error.response?.status === 401) {
            Toast.show({
            type: 'error',
            text1: 'Login Gagal',
            text2: 'Email atau password salah',
            position: 'top'
            });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Tidak dapat terhubung ke server',
          position: 'top'
        });
      }
    }
  };

  return (
    <View style={[styles.container, { justifyContent: 'center' }]}>
      <Text style={styles.title}>📒 Syncron Notes</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        type="email"
        placeholderTextColor={colors.gray}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor={colors.gray}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>© 2025 Syncron App</Text>
    </View>
  );
}