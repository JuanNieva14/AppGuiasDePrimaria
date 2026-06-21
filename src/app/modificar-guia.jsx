import { View, ScrollView, Alert, StyleSheet } from "react-native";
import { Divider, Text, TextInput, Switch, Button, IconButton, ActivityIndicator } from "react-native-paper";
import { useState, useEffect, useCallback } from "react";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { modificarGuia, obtenerGuia, listarGuias, listarMaterias, listarGrados } from "../services/guiaService";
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

export default function ModificarGuia() {
  const { id: paramId } = useLocalSearchParams();

  const [guias, setGuias] = useState([]);
  const [guiaId, setGuiaId] = useState(paramId || "");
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

  useFocusEffect(
    useCallback(() => {
      listarTodas();
    }, [])
  );

  useEffect(() => {
    if (paramId) {
      setGuiaId(paramId);
      cargarGuia(paramId);
    }
  }, [paramId]);

  async function listarTodas() {
    try {
      const data = await listarGuias();
      setGuias(data);
    } catch (e) {
      Alert.alert("Error", e?.message || String(e));
    }
  }

  async function cargarGuia(id) {
    setCargando(true);
    try {
      const data = await obtenerGuia(id);
      setFormulario({
        titulo: data.titulo,
        codigo: data.codigo || "",
        materia_id: data.materia_id,
        grado_id: data.grado_id,
        descripcion: data.descripcion || "",
        precio: String(data.precio || 0),
        disponible: data.disponible,
        archivo_url: data.archivo_url || "",
      });
      setMateriaNombre(data.materia_nombre || "");
      setGradoNombre(data.grado_nombre || "");
    } catch (e) {
      Alert.alert("Error", e?.response?.data?.detail || e?.message || String(e));
    } finally {
      setCargando(false);
    }
  }

  async function buscar() {
    await cargarGuia(guiaId);
  }

  async function guardar() {
    setCargando(true);
    try {
      await modificarGuia(guiaId, {
        ...formulario,
        precio: parseFloat(formulario.precio) || 0,
      });
      Alert.alert("Exito", "Guia guardada correctamente.");
      setGuiaId("");
      setFormulario(INITIAL_FORM);
      setMateriaNombre("");
      setGradoNombre("");
      listarTodas();
    } catch (e) {
      Alert.alert("Error", e?.message || String(e));
    } finally {
      setCargando(false);
    }
  }

  function limpiar() {
    setGuiaId("");
    setFormulario(INITIAL_FORM);
    setMateriaNombre("");
    setGradoNombre("");
  }

  function seleccionarGuia(guia) {
    setGuiaId(String(guia.id));
    setFormulario({
      titulo: guia.titulo,
      codigo: guia.codigo || "",
      materia_id: guia.materia_id,
      grado_id: guia.grado_id,
      descripcion: guia.descripcion || "",
      precio: String(guia.precio || 0),
      disponible: guia.disponible,
      archivo_url: guia.archivo_url || "",
    });
    setMateriaNombre(guia.materia_nombre || "");
    setGradoNombre(guia.grado_nombre || "");
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Seleccione una guia de la lista</Text>

        {guias.map((g) => (
          <View key={g.id} style={styles.card}>
            <View style={styles.cardInfo}>
              <Text variant="titleMedium">{g.titulo}</Text>
              <Text variant="bodySmall" style={styles.meta}>
                {g.materia_nombre}{g.grado_nombre ? " · " + g.grado_nombre : ""}
              </Text>
            </View>
            <IconButton
              icon="pencil"
              iconColor="#9ED2A0"
              size={20}
              style={styles.iconBtn}
              onPress={() => seleccionarGuia(g)}
              disabled={cargando}
            />
          </View>
        ))}

        <Divider style={styles.divider} />

        <Text variant="titleMedium" style={styles.sectionTitle}>O busque por ID</Text>

        <TextInput
          mode="outlined"
          label="Buscar"
          placeholder="ID de la guia"
          value={guiaId}
          onChangeText={(valor) => setGuiaId(valor)}
          disabled={cargando}
          style={styles.input}
        />
        <Button mode="contained" onPress={buscar} loading={cargando} disabled={cargando} buttonColor="#81C784"
  textColor="#000000">
          Buscar
        </Button>

        <Divider style={styles.divider} />

        {cargando && <ActivityIndicator animating size="large" />}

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
       <Button
  mode="contained"
  onPress={guardar}
  loading={cargando}
  disabled={cargando}
  buttonColor="#81C784"
  textColor="#000000"
  style={styles.button}
>
  Guardar
</Button>
        <Button mode="outlined" onPress={limpiar} disabled={cargando} style={styles.button}  buttonColor="#81C784"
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
  sectionTitle: {
    color: "#1F2B1F",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#fff",
  },
  divider: {
    marginVertical: 8,
    backgroundColor: "#C8E7CA",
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
  iconBtn: {
    margin: 0,
  },
});
