import { View, ScrollView, Alert, StyleSheet } from "react-native";
import { TextInput, Switch, Button, Text } from "react-native-paper";
import { useState, useEffect } from "react";
import { crearGuia, listarMaterias, listarGrados } from "../services/guiaService";
import ListPicker from "../components/ListPicker";

const INITIAL_FORM = {
  titulo: "",
  codigo: "",
  materia_id: null,
  grado_id: null,
  descripcion: "",
  precio: "",
  disponible: true,
  archivo_url: "",
};

export default function CrearGuia() {
  const [formulario, setFormulario] = useState(INITIAL_FORM);
  const [materias, setMaterias] = useState([]);
  const [grados, setGrados] = useState([]);
  const [materiaNombre, setMateriaNombre] = useState("");
  const [gradoNombre, setGradoNombre] = useState("");
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    listarMaterias().then(setMaterias).catch(() => {});
    listarGrados().then(setGrados).catch(() => {});
  }, []);

  async function guardar() {
    setCargando(true);
    try {
      await crearGuia({
        ...formulario,
        precio: parseFloat(formulario.precio) || 0,
      });
      Alert.alert("Exito", "Guia creada correctamente.");
      setFormulario(INITIAL_FORM);
      setMateriaNombre("");
      setGradoNombre("");
    } catch (e) {
      Alert.alert("Error", e?.message || String(e));
    } finally {
      setCargando(false);
    }
  }

  function limpiar() {
    setFormulario(INITIAL_FORM);
    setMateriaNombre("");
    setGradoNombre("");
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <TextInput
          mode="outlined"
          label="Titulo"
          placeholder="Ej: Sumas y restas"
          value={formulario.titulo}
          onChangeText={(valor) => setFormulario({ ...formulario, titulo: valor })}
          disabled={cargando}
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Codigo"
          placeholder="Ej: GUI-001"
          value={formulario.codigo}
          onChangeText={(valor) => setFormulario({ ...formulario, codigo: valor })}
          disabled={cargando}
          style={styles.input}
        />
        <ListPicker
          label="Materia"
          value={formulario.materia_id}
          selectedLabel={materiaNombre}
          data={materias}
          onSelect={(id, nombre) => {
            setFormulario({ ...formulario, materia_id: id });
            setMateriaNombre(nombre);
          }}
          disabled={cargando}
        />
        <ListPicker
          label="Grado"
          value={formulario.grado_id}
          selectedLabel={gradoNombre}
          data={grados}
          onSelect={(id, nombre) => {
            setFormulario({ ...formulario, grado_id: id });
            setGradoNombre(nombre);
          }}
          disabled={cargando}
        />
        <TextInput
          mode="outlined"
          label="Descripcion"
          placeholder="Descripcion de la guia"
          multiline
          numberOfLines={3}
          value={formulario.descripcion}
          onChangeText={(valor) => setFormulario({ ...formulario, descripcion: valor })}
          disabled={cargando}
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Precio"
          placeholder="Ej: 25.00"
          keyboardType="numeric"
          value={String(formulario.precio)}
          onChangeText={(valor) => setFormulario({ ...formulario, precio: valor })}
          disabled={cargando}
          style={styles.input}
        />
        <View style={styles.switchRow}>
          <Switch
            value={formulario.disponible}
            onValueChange={(valor) => setFormulario({ ...formulario, disponible: valor })}
            disabled={cargando}
            trackColor={{
      false: "#DDE5DD",
      true: "#A5D6A7"
    }}
    thumbColor={
      formulario.disponible ? "#4CAF50" : "#F4F4F4"
    }
          />
          <Text style={styles.switchLabel}>Disponible</Text>
        </View>
        <TextInput
          mode="outlined"
          label="Archivo URL"
          placeholder="https://ejemplo.com/guia.pdf"
          value={formulario.archivo_url}
          onChangeText={(valor) => setFormulario({ ...formulario, archivo_url: valor })}
          disabled={cargando}
          style={styles.input}
        />
        <Button mode="contained" onPress={guardar} loading={cargando} disabled={cargando} style={styles.button} buttonColor="#81C784"
  textColor="#000000">
          Guardar
        </Button>
        <Button mode="outlined" onPress={limpiar} disabled={cargando} style={styles.button} buttonColor="#81C784"
  textColor="#000000">
          Limpiar
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F8FCF8",
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  input: {
    backgroundColor: "#fff",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  switchLabel: {
    fontSize: 16,
    color: "#1F2B1F",
  },
  button: {
    marginTop: 4,
  },
});
