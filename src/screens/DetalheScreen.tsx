import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { DeteccaoEpi } from "../types";

type DetalheProps = {
  item: DeteccaoEpi | null;
  onVoltar: () => void;
};

export default function DetalheScreen({ item, onVoltar }: DetalheProps) {
  if (!item) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Detalhes do Flagrante</Text>
      
      <View style={[styles.card, !item.emUso && styles.cardAlerta]}>
        <Text style={styles.info}><Text style={styles.bold}>ID da Ocorrência:</Text> #{item.id}</Text>
        <Text style={styles.info}><Text style={styles.bold}>EPI Alvo:</Text> {item.equipamento}</Text>
        <Text style={styles.info}><Text style={styles.bold}>Localização:</Text> {item.setor}</Text>
        <Text style={styles.info}><Text style={styles.bold}>Timestamp:</Text> {item.dataHora}</Text>
        <Text style={styles.info}>
          <Text style={styles.bold}>Status de Segurança:</Text>{" "}
          {item.emUso ? "✅ Uso em conformidade" : "❌ Infração Detectada"}
        </Text>
      </View>

      <TouchableOpacity style={styles.botaoVoltar} onPress={onVoltar}>
        <Text style={styles.botaoTexto}>Voltar para Lista</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: "center" },
  titulo: { fontSize: 22, fontWeight: "bold", color: "#1A237E", marginBottom: 20, textAlign: "center" },
  card: { backgroundColor: "#fff", padding: 20, borderRadius: 12, borderWidth: 1, borderColor: "#E0E0E0", marginBottom: 20 },
  cardAlerta: { borderColor: "#F44336", backgroundColor: "#FFEBEE" },
  info: { fontSize: 16, marginBottom: 10, color: "#333" },
  bold: { fontWeight: "bold" },
  botaoVoltar: { backgroundColor: "#666", padding: 14, borderRadius: 8, alignItems: "center" },
  botaoTexto: { color: "#fff", fontWeight: "bold" },
});