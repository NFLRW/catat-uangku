import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useRef, useState } from "react";
import {
    Animated,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {
  // Form States
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Hover / Pressed States
  const [registerHovered, setRegisterHovered] = useState(false);
  const [googleHovered, setGoogleHovered] = useState(false);
  const [loginLinkHovered, setLoginLinkHovered] = useState(false);

  // Show / Hide Password States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Animated Values untuk Border Input
  const usernameAnimatedValue = useRef(new Animated.Value(0)).current;
  const emailAnimatedValue = useRef(new Animated.Value(0)).current;
  const passwordAnimatedValue = useRef(new Animated.Value(0)).current;
  const confirmPasswordAnimatedValue = useRef(new Animated.Value(0)).current;

  // Animated Values untuk Scaling Tombol
  const registerScale = useRef(new Animated.Value(1)).current;
  const googleScale = useRef(new Animated.Value(1)).current;
  const loginLinkScale = useRef(new Animated.Value(1)).current;

  // Helper Animasi
  const animateScale = (animValue: Animated.Value, toValue: number) => {
    Animated.spring(animValue, {
      toValue,
      friction: 5,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const animateBorder = (animValue: Animated.Value, toValue: number) => {
    Animated.timing(animValue, {
      toValue,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  // Interpolasi Warna Border
  const getBorderColor = (animValue: Animated.Value) => {
    return animValue.interpolate({
      inputRange: [0, 1],
      outputRange: ["#d1d5db", "#2563eb"],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Card Container */}
        <View style={styles.card}>
          {/* Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                name="account-plus"
                size={32}
                color="#ffffff"
              />
            </View>
          </View>

          {/* Header */}
          <Text style={styles.title}>Daftar Akun</Text>
          <Text style={styles.subtitle}>Pendaftaran akun Catat UangKU</Text>

          {/* Username Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Username</Text>
            <Animated.View
              style={[
                styles.inputWrapper,
                { borderColor: getBorderColor(usernameAnimatedValue) },
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Masukkan Username"
                placeholderTextColor="#999"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                onFocus={() => animateBorder(usernameAnimatedValue, 1)}
                onBlur={() => animateBorder(usernameAnimatedValue, 0)}
              />
            </Animated.View>
          </View>

          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email</Text>
            <Animated.View
              style={[
                styles.inputWrapper,
                { borderColor: getBorderColor(emailAnimatedValue) },
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Masukkan Email yang valid (example@domain.com)"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                onFocus={() => animateBorder(emailAnimatedValue, 1)}
                onBlur={() => animateBorder(emailAnimatedValue, 0)}
              />
            </Animated.View>
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <Animated.View
              style={[
                styles.inputWrapper,
                { borderColor: getBorderColor(passwordAnimatedValue) },
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Masukkan Password yang valid (8 karakter)"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                onFocus={() => animateBorder(passwordAnimatedValue, 1)}
                onBlur={() => animateBorder(passwordAnimatedValue, 0)}
              />
              <Pressable
                style={styles.iconButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                <MaterialCommunityIcons
                  name={showPassword ? "eye" : "eye-off"}
                  size={20}
                  color="#6b7280"
                />
              </Pressable>
            </Animated.View>
          </View>

          {/* Confirm Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Konfirmasi Password</Text>
            <Animated.View
              style={[
                styles.inputWrapper,
                { borderColor: getBorderColor(confirmPasswordAnimatedValue) },
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Masukkan ulang password"
                placeholderTextColor="#999"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
                onFocus={() => animateBorder(confirmPasswordAnimatedValue, 1)}
                onBlur={() => animateBorder(confirmPasswordAnimatedValue, 0)}
              />
              <Pressable
                style={styles.iconButton}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <MaterialCommunityIcons
                  name={showConfirmPassword ? "eye" : "eye-off"}
                  size={20}
                  color="#6b7280"
                />
              </Pressable>
            </Animated.View>
          </View>

          {/* Spacing sebelum tombol */}
          <View style={{ marginTop: 8 }} />

          {/* Register Button */}
          <Pressable
            onPressIn={() => {
              setRegisterHovered(true);
              animateScale(registerScale, 1.03);
            }}
            onPressOut={() => {
              setRegisterHovered(false);
              animateScale(registerScale, 1);
            }}
            {...(Platform.OS === "web" && {
              onHoverIn: () => {
                setRegisterHovered(true);
                animateScale(registerScale, 1.03);
              },
              onHoverOut: () => {
                setRegisterHovered(false);
                animateScale(registerScale, 1);
              },
            })}
          >
            <Animated.View
              style={[
                styles.primaryButton,
                registerHovered && styles.primaryButtonPressed,
                { transform: [{ scale: registerScale }] },
              ]}
            >
              <Text style={styles.primaryButtonText}>Daftar</Text>
            </Animated.View>
          </Pressable>

          {/* Google Register Button */}
          <Pressable
            onPressIn={() => {
              setGoogleHovered(true);
              animateScale(googleScale, 1.03);
            }}
            onPressOut={() => {
              setGoogleHovered(false);
              animateScale(googleScale, 1);
            }}
            {...(Platform.OS === "web" && {
              onHoverIn: () => {
                setGoogleHovered(true);
                animateScale(googleScale, 1.03);
              },
              onHoverOut: () => {
                setGoogleHovered(false);
                animateScale(googleScale, 1);
              },
            })}
          >
            <Animated.View
              style={[
                styles.googleButton,
                googleHovered && styles.googleButtonPressed,
                { transform: [{ scale: googleScale }] },
              ]}
            >
              <View style={styles.googleButtonContent}>
                <MaterialCommunityIcons
                  name="google"
                  size={20}
                  color="#DB4437"
                />
                <Text style={styles.googleButtonText}>
                  Daftar dengan Google
                </Text>
              </View>
            </Animated.View>
          </Pressable>

          {/* Sign In Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Sudah punya akun? </Text>
            {/* Ubah href sesuai dengan path halaman login Anda */}
            <Link href="/" asChild>
              <Pressable
                onPressIn={() => {
                  setLoginLinkHovered(true);
                  animateScale(loginLinkScale, 1.05);
                }}
                onPressOut={() => {
                  setLoginLinkHovered(false);
                  animateScale(loginLinkScale, 1);
                }}
                {...(Platform.OS === "web" && {
                  onHoverIn: () => {
                    setLoginLinkHovered(true);
                    animateScale(loginLinkScale, 1.05);
                  },
                  onHoverOut: () => {
                    setLoginLinkHovered(false);
                    animateScale(loginLinkScale, 1);
                  },
                })}
              >
                <Animated.Text
                  style={[
                    styles.loginLink,
                    loginLinkHovered && styles.loginLinkHovered,
                    { transform: [{ scale: loginLinkScale }] },
                  ]}
                >
                  Masuk Sekarang!
                </Animated.Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 32, // Menambahkan padding atas-bawah agar card tidak terpotong di layar kecil
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  iconContainer: {
    marginBottom: 24,
    alignItems: "center",
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#6b7280",
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#ffffff",
  },
  iconButton: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  primaryButton: {
    backgroundColor: "#2563eb",
    borderRadius: 8,
    paddingVertical: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  primaryButtonPressed: {
    backgroundColor: "#1d4ed8",
    opacity: 0.9,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
  },
  googleButton: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingVertical: 12,
    marginBottom: 24,
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  googleButtonPressed: {
    backgroundColor: "#f3f4f6",
  },
  googleButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    fontSize: 14,
    color: "#374151",
  },
  loginLink: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563eb",
  },
  loginLinkHovered: {
    color: "#1d4ed8",
    fontWeight: "700",
  },
});
