import React, { useState } from "react";
import { SafeAreaView, StyleSheet, ActivityIndicator, Text } from "react-native";
import CepForm from "./components/CepForm";
import CepResult from "./components/CepResult";

export default function App() {
  const [cepData, setCepData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const handleSearch = async (cep) => {
  const onlyNumbers = cep.replace(/\D/g, ""); // remove caracteres não numéricos

  if (onlyNumbers.length !== 8) {
    setError("CEP inválido. Digite 8 números.");
    return;
  }

  setLoading(true);
  setError("");
  setCepData(null);

  try {
    const response = await fetch(`https://viacep.com.br/ws/${onlyNumbers}/json/`);
    const data = await response.json();

    if (data.erro) {
      setError("CEP não encontrado.");
    } else {
      setCepData(data);
    }
  } catch (err) {
    setError("Erro de conexão. Tente novamente.");
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <CepForm onSearch={handleSearch} />
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {cepData && <CepResult data={cepData} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  error: {
    marginTop: 15,
    color: "red",
    fontWeight: "bold",
  },
});
