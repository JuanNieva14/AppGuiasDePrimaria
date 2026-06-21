import { useState } from "react";
import { View, Modal, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { Text, TextInput, Button } from "react-native-paper";

export default function ListPicker({ label, value, selectedLabel, data, onSelect, disabled }) {
  const [visible, setVisible] = useState(false);

  function handleSelect(item) {
    onSelect(item.id, item.nombre);
    setVisible(false);
  }

  return (
    <View>
      <TextInput
        mode="outlined"
        label={label}
        placeholder={"Seleccione " + label.toLowerCase()}
        value={selectedLabel || ""}
        editable={false}
        onPress={() => !disabled && setVisible(true)}
        right={<TextInput.Icon icon="chevron-down" onPress={() => !disabled && setVisible(true)} />}
        disabled={disabled}
        style={styles.input}
      />

      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text variant="titleLarge" style={styles.title}>Seleccione {label.toLowerCase()}</Text>

            <FlatList
              data={data}
              keyExtractor={(item) => String(item.id)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.option, item.id === value && styles.optionSelected]}
                  onPress={() => handleSelect(item)}
                >
                  <Text style={[styles.optionText, item.id === value && styles.optionTextSelected]}>
                    {item.nombre}
                  </Text>
                </TouchableOpacity>
              )}
              style={styles.list}
            />

            <Button mode="outlined" onPress={() => setVisible(false)} style={styles.closeBtn} buttonColor="#81C784"
  textColor="#000000">
              Cerrar
            </Button>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#fff",
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modal: {
    backgroundColor: "#F8FCF8",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: "60%",
  },
  title: {
    textAlign: "center",
    marginBottom: 16,
    color: "#1F2B1F",
  },
  list: {
    maxHeight: 300,
  },
  option: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 4,
  },
  optionSelected: {
    backgroundColor: "#C8E7CA",
  },
  optionText: {
    fontSize: 16,
    color: "#1F2B1F",
  },
  optionTextSelected: {
    color: "#9ED2A0",
    fontWeight: "bold",
  },
  closeBtn: {
    marginTop: 12,
  },
});
