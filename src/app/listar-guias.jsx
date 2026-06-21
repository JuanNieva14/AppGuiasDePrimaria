import { View, ScrollView, Alert, StyleSheet } from "react-native";
import { Text, ActivityIndicator, IconButton } from "react-native-paper";
import { useEffect, useState } from "react";
import { listarGuias } from "../services/guiaService";

export default function ListarGuias() {
  const [guias, setGuias] = useState([]);
  const [cargando, setCargando] = useState(false);

  async function listar() {
    setCargando(true);
    try {
      const data = await listarGuias();
      setGuias(data);
    } catch (e) {
      Alert.alert("Error", e?.message || String(e));
    } finally {
      setCargando(false);
    }
  }

  function verDetalles(g) {
    Alert.alert(
      g.titulo,
      `Codigo: ${g.codigo || "N/A"}\n\nMateria: ${g.materia_nombre || "N/A"}\nGrado: ${g.grado_nombre || "N/A"}\n\nDescripcion: ${g.descripcion || "N/A"}\n\nPrecio: $${g.precio}\nDisponible: ${g.disponible ? "Si" : "No"}\n\nArchivo: ${g.archivo_url || "N/A"}`
    );
  }

  useEffect(() => {
    listar();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {cargando && <ActivityIndicator animating size="large" style={styles.loader} />}
      <View style={styles.content}>
        {guias.map((g, idx) => (
          <View key={g.id ?? idx} style={styles.card}>
            <View style={styles.cardInfo}>
              <Text variant="titleMedium">{g.titulo}</Text>
              <Text variant="bodySmall">${g.precio}</Text>
              <Text variant="bodySmall" style={styles.meta}>
                {g.materia_nombre}{g.grado_nombre ? " · " + g.grado_nombre : ""}
              </Text>
            </View>
            <IconButton
              icon="eye"
              iconColor="#9ED2A0"
              size={20}
              style={styles.iconBtn}
              onPress={() => verDetalles(g)}
              disabled={cargando}
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F8FCF8",
    flex: 1,
  },
  loader: {
    marginTop: 20,
  },
  content: {
    padding: 20,
    gap: 12,
  },
  card: {
    backgroundColor: "#EAF7EC",
    borderRadius: 10,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  cardInfo: {
    flex: 1,
  },
  meta: {
    color: "#4A5E4A",
    marginTop: 2,
  },
  cardActions: {
    flexDirection: "row",
  },
  iconBtn: {
    margin: 0,
  },
});
