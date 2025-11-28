import { View, TextInput, Alert, Image, Text } from "react-native";
import React, { useState } from "react";
import api from "@/src/api/api";
import { styles } from "@/src/screens/buscarPokemon/styless";
import Botao from "@/src/components/Botao";

export default function BuscarPokemon() {
  const [nome, buscaNome] = useState("");
  const [imagem, guardaImagem] = useState(null); 
  const [nomePokemon, guardaNomePokemon] = useState(null); 


  const buscar = async () => {
    try {
      const resp = await api.get(`/${nome.toLowerCase()}`);
      console.log(resp.data);

      if (resp.status == 404) {
      console.log("teste");
        Alert.alert("teste")
        return;
      }

      guardaImagem(resp.data.sprites.back_default); 
      guardaNomePokemon(resp.data.species.name); 

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Pesquisar Pokémon"
        value={nome}
        onChangeText={buscaNome}
      />

      <Botao texto="Buscar" onPress={buscar} />

      <View style={styles.imagem}>
        {imagem && (
          <Image
            source={{ uri: imagem }}
            style={styles.imagem}
            resizeMode="contain"
          />
        )}
      </View>

      <View>
        <Text style={styles.texto}>
            {nomePokemon}
        </Text>
      </View>
    </View>
  );
}
