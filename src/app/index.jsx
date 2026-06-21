import * as React from "react";
import { MD3LightTheme, PaperProvider } from "react-native-paper";
import App from "./app";

const temaVerde = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#9ED2A0",
    primaryContainer: "#C8E7CA",
    onPrimary: "#1F2B1F",
    secondary: "#9ED2A0",
    secondaryContainer: "#EAF7EC",
    background: "#F8FCF8",
    onBackground: "#1F2B1F",
    surface: "#EAF7EC",
    onSurface: "#1F2B1F",
    surfaceVariant: "#C8E7CA",
    onSurfaceVariant: "#4A5E4A",
    outline: "#C8E7CA",
    outlineVariant: "#EAF7EC",
    inverseSurface: "#9ED2A0",
    elevation: {
      level0: "transparent",
      level1: "#F8FCF8",
      level2: "#EAF7EC",
      level3: "#C8E7CA",
      level4: "#C8E7CA",
      level5: "#9ED2A0",
    },
  },
};

export default function Main() {
  return (
    <PaperProvider theme={temaVerde}>
      <App />
    </PaperProvider>
  );
}
