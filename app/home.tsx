import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { useThemeContext } from "./theme-context";

export default function HomeScreen() {
  const { theme, colors, toggleTheme } = useThemeContext();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>Home Page</Text>
        <Text style={[styles.subtitle, { color: colors.subtext }]}>
          Current Theme: {theme}
        </Text>

        <Image
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/en/3/34/University_of_Davao_Seal.png",
          }}
          style={styles.homeImage}
        />

        <Text style={[styles.welcomeText, { color: colors.text }]}>
          Hello, Sample User!
        </Text>

        <Pressable
          style={[styles.button, { backgroundColor: colors.button }]}
          onPress={toggleTheme}
        >
          <Text style={[styles.buttonText, { color: colors.buttonText }]}>
            Switch Theme
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: "center",
  },
  homeImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#22c55e",
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 24,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  buttonText: {
    fontWeight: "700",
    fontSize: 16,
  },
});