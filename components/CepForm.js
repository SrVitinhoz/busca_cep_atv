import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function CepForm({ onSearch }) {
  const [cep, setCep] = useState("");

  const handlePress = () => {
    if (cep.length === 8) {
      onSearch(cep);
    } else {
      alert("Digite um CEP válido com 8 dígitos.");
    }
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Digite o CEP"
        keyboardType="numeric"
        maxLength={8}
        value={cep}
        onChangeText={setCep}
      />
      <Button title="Buscar" onPress={handlePress} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
