import { router } from "expo-router";

import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import Animated, {
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";

import {
  useEffect,
  useState,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import * as LocalAuthentication from "expo-local-authentication";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  useEffect(() => {
    checkBiometrics();
  }, []);

  const checkBiometrics = async () => {
    try {
      const loggedIn =
        await AsyncStorage.getItem(
          "loggedIn"
        );

      if (loggedIn !== "true") {
        return;
      }

      const compatible =
        await LocalAuthentication.hasHardwareAsync();

      if (!compatible) {
        return;
      }

      const enrolled =
        await LocalAuthentication.isEnrolledAsync();

      if (!enrolled) {
        return;
      }

      const result =
        await LocalAuthentication.authenticateAsync(
          {
            promptMessage:
              "Login with Face ID",
            fallbackLabel:
              "Use Passcode",
          }
        );

      if (result.success) {
        router.replace("/main/home");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(
        "Oops",
        "Please complete all fields."
      );

      return;
    }

    try {
      // get users
      const storedUsers =
        await AsyncStorage.getItem(
          "users"
        );

      const users = storedUsers
        ? JSON.parse(storedUsers)
        : [];

      // find matching user
      const user = users.find(
        (u: any) =>
          u.email === email &&
          u.password === password
      );

      if (!user) {
        Alert.alert(
          "Login Failed",
          "Invalid email or password."
        );

        return;
      }

      // save session
      await AsyncStorage.setItem(
        "loggedIn",
        "true"
      );

      // save current logged user
      await AsyncStorage.setItem(
        "currentUser",
        JSON.stringify(user)
      );

      Alert.alert(
        "Success",
        `Welcome back, ${user.name} 💖`
      );

      router.replace("/main/home");

    } catch (error) {
      console.log(error);

      Alert.alert(
        "Error",
        "Something went wrong."
      );
    }
  };

  return (
    <View style={styles.container}>
      <Animated.Text
        entering={FadeInUp.duration(700)}
        style={styles.logo}
      >
        Friendster 2.0
      </Animated.Text>

      <Animated.Text
        entering={FadeInUp.duration(900)}
        style={styles.title}
      >
        Meet your{"\n"}favorite people
        again.
      </Animated.Text>

      <Animated.Text
        entering={FadeInUp.duration(1100)}
        style={styles.subtitle}
      >
        A modern social experience
        inspired by the golden internet
        era.
      </Animated.Text>

      <Animated.View
        entering={FadeInDown.duration(
          1200
        )}
        style={styles.card}
      >
        <TextInput
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginText}>
            Login
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            router.push("/auth/signup")
          }
        >
          <Text style={styles.signupText}>
            Don’t have an account?{" "}
            <Text
              style={styles.signupBold}
            >
              Sign Up
            </Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.faceIdButton}
          onPress={checkBiometrics}
        >
          <Text style={styles.faceIdText}>
            🔐 Login with Face ID
          </Text>
        </TouchableOpacity>
      </Animated.View>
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
    fontSize: 18,
    fontWeight: "700",
    color: "#EC4899",
    marginBottom: 20,
    letterSpacing: 1,
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#111827",
    lineHeight: 50,
  },

  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 14,
    lineHeight: 24,
    marginBottom: 34,
  },

  card: {
    backgroundColor:
      "rgba(255,255,255,0.95)",
    padding: 22,
    borderRadius: 30,

    shadowColor: "#EC4899",
    shadowOpacity: 0.08,
    shadowRadius: 25,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 6,
  },

  input: {
    backgroundColor: "#F9FAFB",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    fontSize: 16,
    color: "#111827",
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },

  loginButton: {
    backgroundColor: "#EC4899",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },

  loginText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },

  signupText: {
    textAlign: "center",
    marginTop: 24,
    color: "#6B7280",
    fontSize: 14,
  },

  signupBold: {
    color: "#EC4899",
    fontWeight: "700",
  },

  faceIdButton: {
    marginTop: 22,
    backgroundColor: "#FCE7F3",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  faceIdText: {
    color: "#EC4899",
    fontWeight: "700",
    fontSize: 15,
  },
});