import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { DeteccaoEpi } from "../types";
import { DeteccaoCard } from "../components";

type ListagemProps = {
  dados: DeteccaoEpi[];
  onSelecionar: (item: DeteccaoEpi) => void;
  onNavegarCadastro: () => void;
};

export default function ListagemScreen({ dados, onSelecionar, onNavegarCadastro }: ListagemProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Logs de Segurança (YOLOv8)</Text>
      
      <ScrollView style={styles.lista}>
        {dados.map((item) => (
          <DeteccaoCard key={item.id} deteccao={item} onSelecionar={onSelecionar} />
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.botaoFlutuante} onPress={onNavegarCadastro}>
        <Text style={styles.botaoTexto}>+ Novo Log</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titulo: { fontSize: 22, fontWeight: "bold", color: "#1A237E", marginBottom: 16, textAlign: "center" },
  lista: { flex: 1 },
  botaoFlutuante: {
    backgroundColor: "#1A237E",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  botaoTexto: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});