import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const NAVY = '#0A1128';
const NAVY_LIGHT = '#111B3D';
const GOLD = '#F5B301';
const GOLD_DARK = '#C98F00';
const BORDER = '#26346B';
const MUTED = '#94A3B8';
const ERROR = '#F87171';
const ERROR_BG = '#4A1D24';

export default function LoginScreen() {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  function handleLogin() {
    if (studentId === '' || password === '') {
      setError('Please enter your ID and password.');
      return;
    }

    if (studentId === '202212345' && password === '1234') {
      setError('');
      router.replace('/screens/dashboard');
    } else {
      setError('Invalid ID and password.');
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.glowTop} />
        <View style={styles.glowBottom} />

        <View style={styles.content}>
          <View style={styles.logoOuter}>
            <View style={styles.logoInner}>
              <Ionicons name="qr-code" size={48} color={GOLD} />
            </View>
          </View>

          <Text style={styles.title}>Smart QR Attendance</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          <View style={styles.card}>
            <Text style={styles.label}>Student ID</Text>
            <View style={[styles.inputWrap, focused === 'id' && styles.inputFocused]}>
              <Ionicons
                name="person-outline"
                size={20}
                color={focused === 'id' ? GOLD : MUTED}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your ID"
                placeholderTextColor="#64748B"
                value={studentId}
                onChangeText={setStudentId}
                onFocus={() => setFocused('id')}
                onBlur={() => setFocused(null)}
                autoCapitalize="none"
              />
            </View>

            <Text style={styles.label}>Password</Text>
            <View
              style={[styles.inputWrap, focused === 'password' && styles.inputFocused]}
            >
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={focused === 'password' ? GOLD : MUTED}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#64748B"
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(null)}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                onSubmitEditing={handleLogin}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={10}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={MUTED}
                />
              </Pressable>
            </View>

            {error !== '' && (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={18} color={ERROR} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && { backgroundColor: GOLD_DARK },
              ]}
              onPress={handleLogin}
            >
              <Text style={styles.buttonText}>Login</Text>
              <Ionicons name="arrow-forward" size={20} color={NAVY} />
            </Pressable>
          </View>

          <Text style={styles.footer}>Scan. Record. Done.</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: NAVY,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  glowTop: {
    position: 'absolute',
    top: -120,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: GOLD,
    opacity: 0.08,
  },
  glowBottom: {
    position: 'absolute',
    bottom: -140,
    left: -120,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#3B5BDB',
    opacity: 0.12,
  },
  content: {
    width: '100%',
    maxWidth: 440,
    alignItems: 'center',
  },
  logoOuter: {
    width: 118,
    height: 118,
    borderRadius: 59,
    backgroundColor: 'rgba(245, 179, 1, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  logoInner: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: NAVY_LIGHT,
    borderWidth: 2,
    borderColor: GOLD,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F8FAFC',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 15,
    color: MUTED,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 28,
  },
  card: {
    width: '100%',
    backgroundColor: NAVY_LIGHT,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  label: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 2,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: NAVY,
    borderWidth: 1.5,
    borderColor: BORDER,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  inputFocused: {
    borderColor: GOLD,
  },
  input: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 15,
    paddingVertical: 14,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: ERROR_BG,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    flex: 1,
    color: ERROR,
    fontSize: 13,
    fontWeight: '600',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: GOLD,
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 4,
  },
  buttonText: {
    color: NAVY,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  footer: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 24,
    letterSpacing: 1,
  },
});