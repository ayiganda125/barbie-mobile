import { useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
    ActivityIndicator,
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useAuth } from "../../hooks";

// ── Types ─────────────────────────────────────────────────────
interface FieldErrors {
  username?: string;
  password?: string;
}

// ── Validation helpers ────────────────────────────────────────
const MIN_USERNAME_LENGTH = 3;
const MIN_PASSWORD_LENGTH = 6;

function validateFields(username: string, password: string): FieldErrors {
  const errors: FieldErrors = {};

  if (!username.trim()) {
    errors.username = "Username is required.";
  } else if (username.trim().length < MIN_USERNAME_LENGTH) {
    errors.username = `Username must be at least ${MIN_USERNAME_LENGTH} characters.`;
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  return errors;
}

// ── Component ─────────────────────────────────────────────────
export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);

  const passwordRef = useRef<TextInput>(null);

  // Clear field-level error + API error when user types
  const handleEmailChange = useCallback((value: string) => {
    setEmail(value);
    setFieldErrors((prev) => ({ ...prev, email: undefined }));
    setApiError(null);
  }, []);

  const handlePasswordChange = useCallback((value: string) => {
    setPassword(value);
    setFieldErrors((prev) => ({ ...prev, password: undefined }));
    setApiError(null);
  }, []);

  const handleLogin = useCallback(async () => {
    // Client-side validation
    const errors = validateFields(email, password);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setApiError(null);

    try {
      await login(email.trim(), password);
      // Navigation will be handled by the auth context
      router.replace("/(tabs)" as never);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : "Login failed. Please try again.";
      setApiError(errorMsg);
    }
  }, [email, password, login, router]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#08160d" />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.logoOuter}>
                <Image
                  source={require("../../../assets/images/atis-logo.png")}
                  resizeMode="cover"
                  style={styles.logoImage}
                />
              </View>
              <Text style={styles.eyebrow}>Welcome to atis</Text>
              <Text style={styles.brandText}>
                Attendance Tracking via Identity Scanning
              </Text>
            </View>

            <View style={styles.form}>
              {/* ── API error banner ── */}
              {apiError ? (
                <View style={styles.errorBanner}>
                  <Text style={styles.errorBannerText}>{apiError}</Text>
                </View>
              ) : null}

              {/* ── Email field ── */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={[
                    styles.input,
                    focusedField === "email" && styles.inputFocused,
                    fieldErrors.email ? styles.inputError : undefined,
                  ]}
                  value={email}
                  onChangeText={handleEmailChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your email"
                  placeholderTextColor="rgba(255,255,255,0.4)"
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  submitBehavior="submit"
                  editable={!isLoading}
                  accessibilityLabel="Email"
                />
                {fieldErrors.email ? (
                  <Text style={styles.fieldError}>{fieldErrors.email}</Text>
                ) : null}
              </View>

              {/* ── Password field ── */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    ref={passwordRef}
                    style={[
                      styles.input,
                      styles.passwordInput,
                      focusedField === "password" && styles.inputFocused,
                      fieldErrors.password ? styles.inputError : undefined,
                    ]}
                    value={password}
                    onChangeText={handlePasswordChange}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Enter your password"
                    placeholderTextColor="rgba(255,255,255,0.4)"
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    returnKeyType="done"
                    onSubmitEditing={handleLogin}
                    editable={!isLoading}
                    accessibilityLabel="Password"
                  />
                  <Pressable
                    onPress={() => setShowPassword((v) => !v)}
                    style={styles.eyeButton}
                    hitSlop={8}
                  >
                    <Text style={styles.eyeText}>
                      {showPassword ? "Hide" : "Show"}
                    </Text>
                  </Pressable>
                </View>
                {fieldErrors.password ? (
                  <Text style={styles.fieldError}>{fieldErrors.password}</Text>
                ) : null}
              </View>

              {/* ── Submit button ── */}
              <Pressable
                onPress={handleLogin}
                disabled={isLoading}
                style={({ pressed }) => [
                  styles.loginButton,
                  pressed && !isLoading && { opacity: 0.85 },
                  isLoading && styles.loginButtonDisabled,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Sign in"
              >
                {isLoading ? (
                  <ActivityIndicator color="#1e5e2c" size="small" />
                ) : (
                  <Text style={styles.loginButtonText}>Sign In</Text>
                )}
              </Pressable>

              <Pressable
                onPress={() => console.log("Forgot password")}
                style={styles.forgotButton}
                disabled={isLoading}
              >
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#08160d",
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#1c5f2b",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  content: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 36,
  },
  logoOuter: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
    marginBottom: 16,
  },
  logoImage: {
    width: "100%",
    height: "100%",
    marginTop: 2,
  },
  eyebrow: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  brandText: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 28,
    textAlign: "center",
    paddingHorizontal: 8,
  },
  form: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#ffffff",
    fontSize: 15,
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 64,
  },
  eyeButton: {
    position: "absolute",
    right: 16,
    top: 0,
    bottom: 0,
    justifyContent: "center",
  },
  eyeText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontWeight: "600",
  },
  inputFocused: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderColor: "#ffffff",
  },
  loginButton: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
    elevation: 2,
  },
  loginButtonText: {
    color: "#1e5e2c",
    fontSize: 16,
    fontWeight: "800",
  },
  forgotButton: {
    alignItems: "center",
    marginTop: 20,
    paddingVertical: 8,
  },
  forgotText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
  },
  errorBanner: {
    backgroundColor: "rgba(220,38,38,0.15)",
    borderWidth: 1,
    borderColor: "rgba(220,38,38,0.4)",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
  },
  errorBannerText: {
    color: "#fca5a5",
    fontSize: 14,
    lineHeight: 20,
  },
  fieldError: {
    color: "#fca5a5",
    fontSize: 12,
    marginTop: 6,
  },
  inputError: {
    borderColor: "rgba(220,38,38,0.6)",
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
});
