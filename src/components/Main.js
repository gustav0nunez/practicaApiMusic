import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { buscarCanciones } from "../axios/services/cancionService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { style } from "../styles";

const Main = () => {
  const [busqueda, setBusqueda] = useState("");
  const [canciones, setCanciones] = useState([]);
  const [favoritas, setFavoritas] = useState([]);

  const handleBuscar = async () => {
    const resultadoApi = await buscarCanciones(busqueda);
    setCanciones(resultadoApi);
  };

  const cancionesFavoritas = async (cancion) => {
    const listaNueva = [...favoritas, cancion];
    setFavoritas(listaNueva);
    await AsyncStorage.setItem("@mis_favoritos", JSON.stringify(listaNueva));
  };

  useEffect(() => {
    const cargarFavoritos = async () => {
      const datosGuardados = await AsyncStorage.getItem("@mis_favoritos");
      if (datosGuardados !== null) {
        const listaNueva = JSON.parse(datosGuardados);
        setFavoritas(listaNueva);
      }
    };
    cargarFavoritos();
  }, []);

  return (
    <SafeAreaView style={style.container}>
      <View style={style.searchContainer}>
        <TextInput
          placeholder="Buscar Canción..."
          value={busqueda}
          onChangeText={setBusqueda}
          style={style.input}
        />
        <TouchableOpacity onPress={handleBuscar} style={style.searchButton}>
          <FontAwesome name="search" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={canciones}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={style.listContainer}
        renderItem={({ item }) => {
          return (
            <View style={style.card}>
              <Image
                source={{
                  uri: item.Image || "https://via.placeholder.com/150",
                }}
                style={style.image}
              />

              <View style={style.textContainer}>
                <Text style={style.title}>{item.name}</Text>
                <Text style={style.artist}>{item.artist}</Text>
              </View>

              <TouchableOpacity
                onPress={() => cancionesFavoritas(item)}
                style={style.favoriteButton}
              >
                <FontAwesome name="heart-o" size={22} color="red" />
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default Main;
