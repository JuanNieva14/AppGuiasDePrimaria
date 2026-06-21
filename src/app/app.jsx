import { router, Stack } from "expo-router";
import { List } from "react-native-paper";
import { View, ScrollView, StyleSheet } from "react-native";

export default function App() {
  return (
    <>
      <Stack.Screen options={{ title: "Guias de Primaria" }} />
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <List.Item
            style={styles.menuItem}
            title="Crear guia"
            left={(props) => <List.Icon {...props} icon="plus-circle" color="#9ED2A0" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("crear-guia")}
          />
          <List.Item
            style={styles.menuItem}
            title="Modificar guia"
            left={(props) => <List.Icon {...props} icon="pencil-circle" color="#9ED2A0" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("modificar-guia")}
          />
          <List.Item
            style={styles.menuItem}
            title="Listar guias"
            left={(props) => <List.Icon {...props} icon="format-list-bulleted" color="#9ED2A0" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("listar-guias")}
          />
          <List.Item
            style={styles.menuItem}
            title="CRUD guia"
            left={(props) => <List.Icon {...props} icon="book-open-variant" color="#9ED2A0" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("crud-guia")}
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F8FCF8",
    flex: 1,
  },
  content: {
    padding: 20,
  },
  menuItem: {
    backgroundColor: "#EAF7EC",
    borderRadius: 10,
    marginBottom: 10,
  },
});
