import React from "react";
import { View, Text, StyleSheet, Image, Pressable, SafeAreaView } from "react-native";
import { useThemeContext } from "./theme-context";

export default function HomeScreen() {
  const { theme, colors, toggleTheme } = useThemeContext();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.inner}>
        {/* Status Indicator */}
        <View style={[styles.statusBadge, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.statusDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.statusText, { color: colors.text }]}>
            SYSTEM: {theme.toUpperCase()}
          </Text>
        </View>

        {/* Main Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Dashboard</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Access level: Authorized
            </Text>
          </View>

          <Image
            source={{
              uri: "https://upload.wikimedia.org/wikipedia/en/3/34/University_of_Davao_Seal.png",
            }}
            style={[styles.homeImage, { borderColor: colors.border }]}
          />

          <View style={styles.welcomeSection}>
            <Text style={[styles.welcomeLabel, { color: colors.textSecondary }]}>USER IDENTIFIED</Text>
            <Text style={[styles.welcomeText, { color: colors.text }]}>
              Sample User
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 }
            ]}
            onPress={toggleTheme}
          >
            <Text style={[styles.buttonText, { color: colors.onPrimary }]}>
              Switch Theme
            </Text>
          </Pressable>
        </View>
        
        
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    padding: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 2,
    borderWidth: 1,
    marginBottom: 32,
    alignSelf: 'flex-start'
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 8,
  },
  statusText: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  card: {
    width: "100%",
    padding: 32,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: "center",
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 4,
  },
  homeImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 32,
    borderWidth: 1,
    backgroundColor: '#000'
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  welcomeLabel: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 4,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "700",
  },
  button: {
    width: '100%',
    paddingVertical: 18,
    borderRadius: 2,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: "900",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  versionText: {
    marginTop: 32,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  }
});