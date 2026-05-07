import {
    StyleSheet,
    View
} from "react-native";

import { router } from "expo-router";

import Animated, {
    FadeIn,
    FadeInDown,
} from "react-native-reanimated";

import { useEffect } from "react";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/auth");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Text
        entering={FadeIn.duration(1200)}
        style={styles.logo}
      >
        friendster
      </Animated.Text>

      <Animated.Text
        entering={FadeInDown.duration(1600)}
        style={styles.subtitle}
      >
        reconnect with your world ✨
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF7FB",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    fontSize: 54,
    fontWeight: "900",
    color: "#EC4899",
    letterSpacing: -2,
  },

  subtitle: {
    marginTop: 18,
    fontSize: 18,
    color: "#9CA3AF",
  },
});