import { View, ScrollView, Alert, StyleSheet } from "react-native";
import { Text, ActivityIndicator, IconButton, FAB } from "react-native-paper";
import { useState, useCallback } from "react";
import { useRouter, useFocusEffect, Stack } from "expo-router";
import { listarGuias, eliminarGuia } from "../services/guiaService";

export default function CrudGuia() {
  const [guias, setGuias] = useState([]);
  const [cargando, setCargando] = useState(false);
  const navegador = useRouter();

  async function listar() {
    setCargando(true);
    try {
      const datos = await listarGuias();
      setGuias(datos);
    } catch (e) {
      Alert.alert("Error", e?.message || String(e));
    } finally {
      setCargando(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      listar();
    }, [])
  );

  function onEliminar(guia) {
    Alert.alert("Confirmar eliminacion", `Deseas eliminar "${guia.titulo}"?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          setCargando(true);
          try {
            await eliminarGuia(guia.id);
            Alert.alert("Exito", "Guia eliminada con exito");
            listar();
          } catch (e) {
            Alert.alert("Error", e?.message || String(e));
          } finally {
            setCargando(false);
          }
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "CRUD guia" }} />

      <ScrollView>
        {cargando && <ActivityIndicator animating size="large" style={styles.loader} />}
        <View style={styles.content}>
          {guias.map((guia, indice) => (
            <View key={guia.id ?? indice} style={styles.card}>
              <View style={styles.cardInfo}>
                <Text variant="titleMedium">{guia.titulo}</Text>
                <Text variant="bodySmall">${guia.precio}</Text>
                <Text variant="bodySmall" style={styles.meta}>
                  {guia.materia_nombre}{guia.grado_nombre ? " · " + guia.grado_nombre : ""}
                </Text>
              </View>
              <View style={styles.cardActions}>
                <IconButton
                  icon="pencil"
                  iconColor="#9ED2A0"
                  size={20}
                  style={styles.iconBtn}
                  onPress={() => navegador.push({ pathname: "/modificar-guia", params: { id: guia.id } })}
                  disabled={cargando}
                />
                <IconButton
                  icon="delete"
                  iconColor="#e57373"
                  size={20}
                  style={styles.iconBtn}
                  onPress={() => onEliminar(guia)}
                  disabled={cargando}
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <FAB
        icon="plus"
        color="#fff"
        style={styles.fab}
        onPress={() => navegador.push("/crear-guia")}
        disabled={cargando}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FCF8",
  },
  loader: {
    marginTop: 20,
  },
  content: {
    padding: 20,
    gap: 12,
    paddingBottom: 80,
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
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: "#9ED2A0",
  },
});
