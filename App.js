import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, Image, FlatList, StyleSheet, Alert,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CameraView, useCameraPermissions } from 'expo-camera';

const Stack = createNativeStackNavigator();

// ---------- TELA 1: CÂMERA ----------
function CameraScreen({ navigation, fotos, setFotos }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const cameraRef = useRef(null);

  // Ainda carregando o status da permissão
  if (!permission) {
    return <View style={styles.center}><Text>Carregando...</Text></View>;
  }

  // Permissão negada ou ainda não concedida
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.msg}>
          Precisamos da sua permissão para usar a câmera.
        </Text>
        {!permission.canAskAgain && (
          <Text style={styles.aviso}>
            A permissão foi negada. Ative a câmera nas configurações do aparelho.
          </Text>
        )}
        <TouchableOpacity style={styles.botao} onPress={requestPermission}>
          <Text style={styles.botaoTexto}>Permitir câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  async function tirarFoto() {
    try {
      if (cameraRef.current) {
        const foto = await cameraRef.current.takePictureAsync();
        setFotos([{ id: Date.now().toString(), uri: foto.uri }, ...fotos]);
        Alert.alert('Pronto!', 'Foto salva na galeria.');
      }
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível tirar a foto.');
    }
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
      <View style={styles.barra}>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
        >
          <Text style={styles.botaoTexto}>Virar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botao} onPress={tirarFoto}>
          <Text style={styles.botaoTexto}>Tirar foto</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Galeria')}
        >
          <Text style={styles.botaoTexto}>Galeria ({fotos.length})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ---------- TELA 2: GALERIA ----------
function GaleriaScreen({ navigation, fotos, setFotos }) {
  function excluir(id) {
    setFotos(fotos.filter((f) => f.id !== id));
  }

  if (fotos.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.msg}>Nenhuma foto ainda.</Text>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Câmera')}
        >
          <Text style={styles.botaoTexto}>Ir para a câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <FlatList
      data={fotos}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 10 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.uri }} style={styles.foto} />
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#c0392b' }]}
            onPress={() => excluir(item.id)}
          >
            <Text style={styles.botaoTexto}>Excluir</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
}

// ---------- APP ----------
export default function App() {
  const [fotos, setFotos] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Câmera">
        <Stack.Screen name="Câmera">
          {(props) => <CameraScreen {...props} fotos={fotos} setFotos={setFotos} />}
        </Stack.Screen>
        <Stack.Screen name="Galeria">
          {(props) => <GaleriaScreen {...props} fotos={fotos} setFotos={setFotos} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  msg: { fontSize: 16, textAlign: 'center', marginBottom: 15 },
  aviso: { color: '#c0392b', textAlign: 'center', marginBottom: 15 },
  barra: {
    flexDirection: 'row', justifyContent: 'space-around',
    padding: 15, backgroundColor: '#111',
  },
  botao: {
    backgroundColor: '#2980b9', paddingVertical: 10,
    paddingHorizontal: 14, borderRadius: 8,
  },
  botaoTexto: { color: '#fff', fontWeight: 'bold' },
  card: { marginBottom: 15, alignItems: 'center' },
  foto: { width: '100%', height: 300, borderRadius: 10, marginBottom: 8 },
});