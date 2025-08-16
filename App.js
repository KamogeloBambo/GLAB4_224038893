import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from "react-native";

export default function App() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    const u = username.trim();
    const p = password.trim();

    if (!u || !p) {
      setMessage("Please enter both username and password.");
    } else if (u === "admin" && p === "1234") {
      setMessage("Login successful!");
    } else {
      setMessage("Invalid username or password.");
    }
  };

  const handleChangeUsername = (text) => {
    setUsername(text);
    if (message) setMessage("");
  };

  const handleChangePassword = (text) => {
    setPassword(text);
    if (message) setMessage("");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Text style={styles.title}>Welcome, please log in</Text>

          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#8a8a8a"
            autoCapitalize="none"
            autoCorrect={false}
            value={username}
            onChangeText={handleChangeUsername}
            returnKeyType="next"
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#8a8a8a"
            secureTextEntry
            value={password}
            onChangeText={handleChangePassword}
            returnKeyType="done"
          />

          <View style={styles.buttonWrap}>
            <Button title="Login" onPress={handleLogin} />
          </View>

          {message !== "" && (
            <Text
              style={[
                styles.message,
                message.includes("success") ? styles.success : styles.error,
              ]}
            >
              {message}
            </Text>
          )}

          <Text style={styles.hint}>
            Username / Password = <Text style={styles.code}>admin / 1234</Text>
          </Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#f5f6fa",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  buttonWrap: {
    marginTop: 4,
  },
  message: {
    marginTop: 16,
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },
  success: {
    color: "green",
  },
  error: {
    color: "red",
  },
  hint: {
    marginTop: 12,
    textAlign: "center",
    color: "#666",
  },
  code: {
    fontFamily: Platform.select({
      ios: "Menlo",
      android: "monospace",
      default: "monospace",
    }),
  },
});
