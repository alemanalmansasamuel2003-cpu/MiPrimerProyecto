import { useState } from 'react';
import {
    Alert,
    Button,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import api from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      console.log(response.data);

      // Obtener el token
      const token = response.data.data.token;

      // Guardar el token
      if (Platform.OS === 'web') {
        localStorage.setItem('token', token);
      } else {
        await SecureStore.setItemAsync('token', token);
      }

      Alert.alert('Éxito', 'Login exitoso');

      // Ir a Home
      router.replace('/home');
    } catch (error: any) {
      console.log(error.response?.data || error.message);

      Alert.alert(
        'Error',
        error.response?.data?.message || 'Credenciales incorrectas'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>

      <TextInput
        placeholder="Correo"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Ingresar" onPress={login} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});