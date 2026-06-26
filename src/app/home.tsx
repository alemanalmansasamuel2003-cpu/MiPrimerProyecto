import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect } from 'react';
import {
  Button,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Home() {

  useEffect(() => {
    verificarToken();
  }, []);

  const verificarToken = async () => {
    let token = null;

    if (Platform.OS === 'web') {
      token = localStorage.getItem('token');
    } else {
      token = await SecureStore.getItemAsync('token');
    }

    if (!token) {
      router.replace('/login');
    }
  };

  const logout = async () => {
    if (Platform.OS === 'web') {
      localStorage.removeItem('token');
    } else {
      await SecureStore.deleteItemAsync('token');
    }

    router.replace('/login');
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Bienvenido
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push('/perfil')}
      >
        <Text style={styles.cardText}>👤 Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => alert('Pantalla Usuarios')}
      >
        <Text style={styles.cardText}>👥 Usuarios</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => alert('Pantalla Configuración')}
      >
        <Text style={styles.cardText}>⚙️ Configuración</Text>
      </TouchableOpacity>

      <View style={styles.logout}>
        <Button
          title="Cerrar Sesión"
          onPress={logout}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,

    elevation: 4,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },

  cardText: {
    fontSize: 20,
    textAlign: 'center',
  },

  logout: {
    marginTop: 30,
  },
});