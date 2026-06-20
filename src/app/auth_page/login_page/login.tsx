import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useRef, useState } from "react";
import {
    Animated,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Hover / Pressed States
  const [forgetPasswordHovered, setForgetPasswordHovered] = useState(false);
  const [registerHovered, setRegisterHovered] = useState(false);
  const [signInHovered, setSignInHovered] = useState(false);
  const [googleHovered, setGoogleHovered] = useState(false);

  // Animated Values yang benar (dibungkus dengan useRef)
  const emailAnimatedValue = useRef(new Animated.Value(0)).current;
  const passwordAnimatedValue = useRef(new Animated.Value(0)).current;

  // Animated Values untuk Scaling Tombol
  const signInScale = useRef(new Animated.Value(1)).current;
  const googleScale = useRef(new Animated.Value(1)).current;
  const forgetPwdScale = useRef(new Animated.Value(1)).current;
  const registerScale = useRef(new Animated.Value(1)).current;

  // Helper untuk animasi skala (Spring memberikan efek interaktif yang lebih natural)
  const animateScale = (animValue: Animated.Value, toValue: number) => {
    Animated.spring(animValue, {
      toValue,
      friction: 5,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleEmailFocus = () => {
    Animated.timing(emailAnimatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false, // false karena menganimasi borderColor
    }).start();
  };

  const handleEmailBlur = () => {
    Animated.timing(emailAnimatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handlePasswordFocus = () => {
    Animated.timing(passwordAnimatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handlePasswordBlur = () => {
    Animated.timing(passwordAnimatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const emailBorderColor = emailAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#d1d5db", "#2563eb"],
  });

  const passwordBorderColor = passwordAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#d1d5db", "#2563eb"],
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Card Container */}
        <View style={styles.card}>
          {/* Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <Text style={styles.icon}>✓</Text>
            </View>
          </View>

          {/* Header */}
          <Text style={styles.title}>Selamat Datang!</Text>
          <Text style={styles.subtitle}>Aplikasi Pencatatan Keuangan</Text>

          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Animated.View
              style={[styles.inputWrapper, { borderColor: emailBorderColor }]}
            >
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                onFocus={handleEmailFocus}
                onBlur={handleEmailBlur}
              />
            </Animated.View>
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <Animated.View
              style={[
                styles.inputWrapper,
                { borderColor: passwordBorderColor },
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                onFocus={handlePasswordFocus}
                onBlur={handlePasswordBlur}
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

          {/* Forget Password Link */}
          <View style={styles.forgetPasswordContainer}>
            <Link href="#" asChild>
              <Pressable
                onPressIn={() => {
                  setForgetPasswordHovered(true);
                  animateScale(forgetPwdScale, 1.05);
                }}
                onPressOut={() => {
                  setForgetPasswordHovered(false);
                  animateScale(forgetPwdScale, 1);
                }}
                {...(Platform.OS === "web" && {
                  onHoverIn: () => {
                    setForgetPasswordHovered(true);
                    animateScale(forgetPwdScale, 1.05);
                  },
                  onHoverOut: () => {
                    setForgetPasswordHovered(false);
                    animateScale(forgetPwdScale, 1);
                  },
                })}
              >
                <Animated.Text
                  style={[
                    styles.forgetPasswordText,
                    forgetPasswordHovered && styles.forgetPasswordTextHovered,
                    { transform: [{ scale: forgetPwdScale }] },
                  ]}
                >
                  Lupa Password?
                </Animated.Text>
              </Pressable>
            </Link>
          </View>

          {/* Sign In Button */}
          <Pressable
            onPressIn={() => {
              setSignInHovered(true);
              animateScale(signInScale, 1.03);
            }}
            onPressOut={() => {
              setSignInHovered(false);
              animateScale(signInScale, 1);
            }}
            {...(Platform.OS === "web" && {
              onHoverIn: () => {
                setSignInHovered(true);
                animateScale(signInScale, 1.03);
              },
              onHoverOut: () => {
                setSignInHovered(false);
                animateScale(signInScale, 1);
              },
            })}
          >
            <Animated.View
              style={[
                styles.signInButton,
                signInHovered && styles.signInButtonPressed,
                { transform: [{ scale: signInScale }] },
              ]}
            >
              <Text style={styles.signInButtonText}>Masuk Sekarang</Text>
            </Animated.View>
          </Pressable>

          {/* Google Login Button */}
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
                <Text style={styles.googleButtonText}>Login Google</Text>
              </View>
            </Animated.View>
          </Pressable>

          {/* Sign Up Link */}
          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>Tidak memiliki akun? </Text>
            <Link href="/auth_page/register_page/register" asChild>
              <Pressable
                onPressIn={() => {
                  setRegisterHovered(true);
                  animateScale(registerScale, 1.05);
                }}
                onPressOut={() => {
                  setRegisterHovered(false);
                  animateScale(registerScale, 1);
                }}
                {...(Platform.OS === "web" && {
                  onHoverIn: () => {
                    setRegisterHovered(true);
                    animateScale(registerScale, 1.05);
                  },
                  onHoverOut: () => {
                    setRegisterHovered(false);
                    animateScale(registerScale, 1);
                  },
                })}
              >
                <Animated.Text
                  style={[
                    styles.registerLink,
                    registerHovered && styles.registerLinkHovered,
                    { transform: [{ scale: registerScale }] },
                  ]}
                >
                  Daftar Sekarang!
                </Animated.Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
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
  icon: {
    fontSize: 32,
    color: "#ffffff",
    fontWeight: "600",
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
  forgetPasswordContainer: {
    marginBottom: 24,
    alignItems: "flex-end",
  },
  forgetPasswordText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  forgetPasswordTextHovered: {
    color: "#2563eb",
    fontWeight: "600",
  },
  signInButton: {
    backgroundColor: "#2563eb",
    borderRadius: 8,
    paddingVertical: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  signInButtonPressed: {
    backgroundColor: "#1d4ed8",
    opacity: 0.9,
  },
  signInButtonText: {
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
  signUpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  signUpText: {
    fontSize: 14,
    color: "#374151",
  },
  registerLink: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563eb",
  },
  registerLinkHovered: {
    color: "#1d4ed8",
    fontWeight: "700",
  },
});
