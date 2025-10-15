import { router } from "expo-router";
import { Button, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>App de Treinos</Text>
      <Button title="Ir para Treinos" onPress={() => router.push("/treinos")} />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 16,
  },
});
