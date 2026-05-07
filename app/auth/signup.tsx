import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";

export default function SignupScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    // CHECK EMPTY FIELDS
    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      Alert.alert(
        "Missing Fields",
        "Please fill in all required fields."
      );

      return;
    }

    try {
      // GET SAVED USERS
      const storedUsers =
        await AsyncStorage.getItem("users");

      const users = storedUsers
        ? JSON.parse(storedUsers)
        : [];

      console.log("Saved Users:", users);

      // CHECK EXISTING EMAIL
      const existingUser = users.find(
        (user: any) =>
          user.email &&
          user.email.trim().toLowerCase() ===
            email.trim().toLowerCase()
      );

      // EMAIL ALREADY EXISTS
      if (existingUser) {
        Alert.alert(
          "Account Already Exists",
          "This email is already registered. Please login instead."
        );

        return;
      }

      // CREATE NEW USER
      const newUser = {
        name: name.trim(),
        email: email.trim(),
        password: password.trim(),
      };

      users.push(newUser);

      // SAVE USERS
      await AsyncStorage.setItem(
        "users",
        JSON.stringify(users)
      );

      Alert.alert(
        "Success 💖",
        "Account created successfully!"
      );

      router.back();

    } catch (error) {
      console.log(error);

      Alert.alert(
        "Error",
        "Email Already Exist.Try a new one."
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Friendster 2.0</Text>

      <Text style={styles.title}>
        Create Account
      </Text>

      <View style={styles.card}>
        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#999"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Email"
          placeholderTextColor="#999"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSignup}
        >
          <Text style={styles.buttonText}>
            Create Account
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
        >
          <Text style={styles.loginText}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF7FB",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logo: {
    color: "#EC4899",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
  },

  title: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#111827",
  },

  card: {
    backgroundColor: "white",
    borderRadius: 30,
    padding: 22,

    shadowColor: "#EC4899",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 5,
  },

  input: {
    backgroundColor: "#F9FAFB",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },

  button: {
    backgroundColor: "#EC4899",
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },

  loginText: {
    textAlign: "center",
    marginTop: 24,
    color: "#666",
  },
});