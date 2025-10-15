import { useEffect, useState } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { db, initDb } from "../data/db";

initDb();



function getTreinos() {
  return db.getAllSync("SELECT * FROM treinos");
}

function insertTreino(atividade, duracaoMin, categoria) {
  db.runSync("INSERT INTO treinos (atividade, duracaoMin, categoria) VALUES (?, ?, ?)", [
    atividade,
    duracaoMin,
    categoria,
  ]);
}

function deleteTreino(id) {
  db.runSync("DELETE FROM treinos WHERE id = ?", [id]);
}

function getTreinoById(id) {
  const [treino] = db.getAllSync("SELECT * FROM treinos WHERE id = ?", [id]);
  return treino;
}

function updateTreino(id, atividade, duracaoMin, categoria) {
  db.runSync(
    "UPDATE treinos SET atividade = ?, duracaoMin = ?, categoria = ? WHERE id = ?",
    [atividade, duracaoMin, categoria, id]
  );
}

// ttela  principal
export default function Sqlite() {
  const [atividade, setAtividade] = useState("");
  const [duracaoMin, setDuracaoMin] = useState("");
  const [categoria, setCategoria] = useState("");
  const [treinos, setTreinos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  function carregarTreinos() {
    setTreinos(getTreinos());
  }

  useEffect(() => {
    carregarTreinos();
  }, []);

  function salvarTreino() {
    const atividadeTrim = atividade.trim();
    const categoriaTrim = categoria.trim();
    const duracaoNum = parseInt(duracaoMin);

    if (!atividadeTrim || !categoriaTrim || isNaN(duracaoNum) || duracaoNum <= 0) {
      Alert.alert("Erro", "Preencha todos os campos corretamente.");
      return;
    }

    insertTreino(atividadeTrim, duracaoNum, categoriaTrim);
    limparCampos();
    carregarTreinos();
  }

  function excluirTreino(id) {
    deleteTreino(id);
    carregarTreinos();
  }

  function editarTreino(id) {
    const treino = getTreinoById(id);
    if (!treino) return;
    setAtividade(treino.atividade);
    setDuracaoMin(String(treino.duracaoMin));
    setCategoria(treino.categoria);
    setEditandoId(id);
  }

  function atualizarTreino() {
    const atividadeTrim = atividade.trim();
    const categoriaTrim = categoria.trim();
    const duracaoNum = parseInt(duracaoMin);

    if (!atividadeTrim || !categoriaTrim || isNaN(duracaoNum) || duracaoNum <= 0 || !editandoId) {
      Alert.alert("Erro", "Preencha todos os campos corretamente.");
      return;
    }

    updateTreino(editandoId, atividadeTrim, duracaoNum, categoriaTrim);
    limparCampos();
    setEditandoId(null);
    carregarTreinos();
  }

  function limparCampos() {
    setAtividade("");
    setDuracaoMin("");
    setCategoria("");
  }

  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>Treinos</Text>

      <View style={estilos.entradaLinha}>
        <TextInput
          placeholder="Atividade (ex: Corrida)"
          style={estilos.campoTexto}
          value={atividade}
          onChangeText={setAtividade}
        />
        <TextInput
          placeholder="Duração (min)"
          style={estilos.campoTexto}
          value={duracaoMin}
          onChangeText={setDuracaoMin}
          keyboardType="numeric"
        />
        <TextInput
          placeholder="Categoria (ex: Cardio)"
          style={estilos.campoTexto}
          value={categoria}
          onChangeText={setCategoria}
        />
      </View>

      <View style={estilos.botoesLinha}>
        <Button title="Salvar" onPress={salvarTreino} disabled={!!editandoId} />
        <Button title="Atualizar" onPress={atualizarTreino} disabled={!editandoId} />
      </View>

      <Button title="Carregar Treinos" onPress={carregarTreinos} />

      <FlatList
        data={treinos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={estilos.itemLinha}>
            <Text style={estilos.textoItem}>
              • {item.atividade} — {item.duracaoMin} min ({item.categoria})
            </Text>
            <View style={estilos.acoesLinha}>
              <Button title="E" onPress={() => editarTreino(item.id)} />
              <Button title="X" color="#b91c1c" onPress={() => excluirTreino(item.id)} />
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}


const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  entradaLinha: {
    gap: 8,
    marginBottom: 12,
  },
  campoTexto: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  botoesLinha: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  textoItem: {
    fontSize: 16,
    paddingVertical: 6,
  },
  itemLinha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  acoesLinha: {
    flexDirection: "row",
    gap: 4,
  },
});
