import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  Image,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import axios from 'axios';

const DogsFinder = () => {
  // Hook para armazenar a URL da imagem do cachorro.
  const [dogImage, setDogImage] = useState(null);
  // Hook para controlar o estado de carregamento.
  const [loading, setLoading] = useState(false);

  // Função assíncrona para buscar uma nova imagem.
  const fetchDogImage = async () => {
    setLoading(true);
    try {
      // Realiza uma requisição GET para a API.
      const response = await axios.get(
        'https://dog.ceo/api/breeds/image/random'
      );
      // Extrai a URL da imagem da resposta da API.
      setDogImage(response.data.message);
    } catch (error) {
      // Tratamento de possíveis erros de rede.
      Alert.alert('Erro', 'Não foi possível buscar uma imagem no momento.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // useEffect para buscar uma imagem assim que o componente for montado.
  useEffect(() => {
    fetchDogImage();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DogsFinder</Text>
      <Text style={styles.subtitle}>
        Clique no botão para alegrar seu dia com uma foto de cachorro!
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        dogImage && (
          <Image source={{ uri: dogImage }} style={styles.image} />
        )
      )}

      {/* Botão que, ao ser clicado, busca uma nova imagem. */}
      <Button
        title="Buscar Nova Imagem"
        onPress={fetchDogImage}
        disabled={loading}
      />
    </View>
  );
};

// Estilos para os componentes da UI.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#ddd',
  },
});

export default DogsFinder;