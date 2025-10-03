import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CepResult({ data }) {
  return (
    <View style={styles.result}>
      <Text style={styles.item}>📍 Logradouro: {data.logradouro}</Text>
      <Text style={styles.item}>🏘️ Bairro: {data.bairro}</Text>
      <Text style={styles.item}>🏙️ Cidade: {data.localidade}</Text>
      <Text style={styles.item}>🌍 Estado: {data.uf}</Text>
      <Text style={styles.item}>🆔 CEP: {data.cep}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  result: {
    marginTop: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    backgroundColor: "#f9f9f9",
  },
  item: {
    marginBottom: 5,
    fontSize: 16,
  },
});
