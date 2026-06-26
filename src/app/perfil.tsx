// Importa el router de Expo Router para poder navegar entre pantallas
import { router } from 'expo-router';

// Importa componentes de React Native
import {
    StyleSheet, // Permite crear estilos CSS para React Native
    Text, // Muestra texto en pantalla
    TouchableOpacity, // Crea botones táctiles
    View // Contenedor similar a un div en HTML
} from 'react-native';

// Componente principal de la pantalla Perfil
export default function Perfil() {

  return (

    // Contenedor principal de toda la pantalla
    <View style={styles.container}>

      {/* Botón para regresar a la pantalla anterior */}
      <TouchableOpacity
        style={styles.backButton}

        // Regresa a la pantalla anterior
        onPress={() => router.back()}
      >

        {/* Texto que aparece dentro del botón */}
        <Text style={styles.backText}>
          ⬅ Regresar
        </Text>

      </TouchableOpacity>

      {/* Título principal de la pantalla */}
      <Text style={styles.title}>
        Mi Perfil
      </Text>

      {/* Tarjeta que contiene la información del usuario */}
      <View style={styles.card}>

        {/* Etiqueta Nombre */}
        <Text style={styles.label}>Nombre:</Text>

        {/* Valor del Nombre */}
        <Text style={styles.value}>
          Samuel Alemán
        </Text>

        {/* Etiqueta Correo */}
        <Text style={styles.label}>Correo:</Text>

        {/* Valor del Correo */}
        <Text style={styles.value}>
          samuel2026@test.com
        </Text>

        {/* Etiqueta Teléfono */}
        <Text style={styles.label}>Teléfono:</Text>

        {/* Valor del Teléfono */}
        <Text style={styles.value}>
          88888888
        </Text>

      </View>

    </View>
  );
}

// Objeto que contiene todos los estilos de la pantalla
const styles = StyleSheet.create({

  // Estilo del contenedor principal
  container: {
    flex: 1, // Ocupa toda la pantalla
    padding: 20, // Espacio interno
    backgroundColor: '#f5f5f5', // Color de fondo gris claro
  },

  // ==========================================
  // BOTÓN REGRESAR
  // ==========================================
  backButton: {

    // Organiza el contenido horizontalmente
    flexDirection: 'row',

    // Centra verticalmente el contenido
    alignItems: 'center',

    // Color de fondo
    backgroundColor: '#007AFF',

    // Espaciado interno
    paddingVertical: 12,
    paddingHorizontal: 20,

    // Bordes redondeados
    borderRadius: 30,

    // Ubicación
    alignSelf: 'flex-start',

    // Márgenes
    marginTop: 20,
    marginBottom: 20,

    // Sombra Android
    elevation: 5,
  },

  // Texto del botón
  backText: {
    color: '#fff', // Texto blanco
    fontSize: 16, // Tamaño de letra
    fontWeight: 'bold', // Negrita
  },

  // Estilo del título "Mi Perfil"
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },

  // Estilo de la tarjeta blanca
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    elevation: 4,
  },

  // Estilo de las etiquetas
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },

  // Estilo de los valores
  value: {
    fontSize: 18,
    marginBottom: 10,
  },

});