import React, { useState } from "react";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useThemeContext } from "../theme-context";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginScreen() {
  const router = useRouter();
  const { colors, toggleTheme, theme } = useThemeContext();
  const [isFocused, setIsFocused] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = () => {
    router.replace("/home");
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.inner}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Identity</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Accessing {theme} mode
          </Text>
        </View>

        {/* Email Field */}
        <Text style={[styles.label, { color: colors.text }]}>IDENTIFIER</Text>
        <Controller
          control={control}
          name="email"
          rules={{ required: "Required" }}
          render={({ field: { onChange, value, onBlur } }) => (
            <TextInput
              style={[
                styles.input,
                { 
                  color: colors.text, 
                  borderColor: isFocused === 'email' ? colors.text : colors.border,
                  backgroundColor: colors.surface 
                }
              ]}
              placeholder="email@domain.com"
              placeholderTextColor={colors.textSecondary}
              onFocus={() => setIsFocused('email')}
              onBlur={() => { onBlur(); setIsFocused(null); }}
              value={value}
              onChangeText={onChange}
              autoCapitalize="none"
            />
          )}
        />
        {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

        <View style={styles.spacer} />

        {/* Password Field */}
        <Text style={[styles.label, { color: colors.text }]}>PASSWORD</Text>
        <Controller
          control={control}
          name="password"
          rules={{ required: "Required" }}
          render={({ field: { onChange, value, onBlur } }) => (
            <TextInput
              style={[
                styles.input,
                { 
                  color: colors.text, 
                  borderColor: isFocused === 'password' ? colors.text : colors.border,
                  backgroundColor: colors.surface 
                }
              ]}
              placeholder="••••••••"
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
              onFocus={() => setIsFocused('password')}
              onBlur={() => { onBlur(); setIsFocused(null); }}
              value={value}
              onChangeText={onChange}
            />
          )}
        />
        {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}

        {/* Actions */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 }
          ]}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={[styles.buttonText, { color: colors.onPrimary }]}>Authorize</Text>
        </Pressable>

        <Pressable
          style={[styles.themeButton, { borderColor: colors.border }]}
          onPress={toggleTheme}
        >
          <Text style={[styles.themeButtonText, { color: colors.textSecondary }]}>
            Switch to {theme === 'dark' ? 'Light' : 'Dark'}
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    padding: 32,
  },
  header: {
    marginBottom: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1.5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    padding: 16,
    borderRadius: 4,
    fontSize: 15,
  },
  spacer: {
    height: 24,
  },
  error: {
    color: "#444",
    fontSize: 11,
    fontWeight: "700",
    marginTop: 4,
    textTransform: "uppercase",
  },
  button: {
    padding: 18,
    borderRadius: 2,
    alignItems: "center",
    marginTop: 40,
  },
  buttonText: {
    fontWeight: "900",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  themeButton: {
    marginTop: 24,
    padding: 14,
    borderWidth: 1,
    borderRadius: 2,
    alignItems: "center",
  },
  themeButtonText: {
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});