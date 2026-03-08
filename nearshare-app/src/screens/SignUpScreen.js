import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { getTheme } from '../theme';
import { Icon } from '../components/Icon';
import { IconButton } from '../components/IconButton';

export default function SignUpScreen({ navigation }) {
  const { isDark, toggleTheme } = useTheme();
  const { signIn } = useAuth();
  const theme = getTheme(isDark);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: theme.bg }]}
    >
      <View style={styles.topBar}>
        <View style={styles.logoRow}>
          <View style={[styles.logoSmall, { backgroundColor: theme.primary }]}>
            <Icon name="share" size={24} color="#fff" />
          </View>
          <Text style={[styles.logoText, { color: theme.text }]}>NearShare</Text>
        </View>
        <TouchableOpacity
          onPress={toggleTheme}
          style={[styles.themeBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
        >
          <Icon name={isDark ? 'light_mode' : 'dark_mode'} size={24} color={theme.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Text style={[styles.title, { color: theme.text }]}>Create Account</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Join the community and start sharing
          </Text>

          <View style={styles.form}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Full Name</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.cardBorder }]}
              placeholder="Enter your name"
              placeholderTextColor={theme.textSecondary}
              value={name}
              onChangeText={setName}
            />

            <Text style={[styles.label, { color: theme.textSecondary }]}>Email Address</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.cardBorder }]}
              placeholder="name@example.com"
              placeholderTextColor={theme.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={[styles.label, { color: theme.textSecondary }]}>Password</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.cardBorder }]}
              placeholder="••••••••"
              placeholderTextColor={theme.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <Text style={[styles.label, { color: theme.textSecondary }]}>Confirm Password</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.cardBorder }]}
              placeholder="••••••••"
              placeholderTextColor={theme.textSecondary}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />

            <TouchableOpacity
              style={[styles.createBtn, { backgroundColor: theme.primary }]}
              onPress={() => signIn()}
              activeOpacity={0.8}
            >
              <Text style={styles.createBtnText}>Create Account</Text>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: theme.cardBorder }]} />
              <Text style={[styles.dividerText, { color: theme.textSecondary, backgroundColor: theme.card }]}>
                Or continue with
              </Text>
            </View>

            <View style={styles.socialRow}>
              <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                <Text style={[styles.socialText, { color: theme.text }]}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                <Icon name="ios" size={20} color={theme.text} />
                <Text style={[styles.socialText, { color: theme.text }]}>Apple</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.signInRow}>
              <Text style={[styles.signInText, { color: theme.textSecondary }]}>
                Already have an account?{' '}
              </Text>
              <Text style={[styles.signInLink, { color: theme.primary }]}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 48,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoSmall: { width: 40, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  logoText: { fontSize: 20, fontWeight: '700' },
  themeBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  scrollContent: { padding: 16, paddingBottom: 48 },
  card: {
    borderRadius: 16,
    padding: 32,
    borderWidth: 1,
  },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, textAlign: 'center', marginBottom: 32 },
  form: { gap: 4 },
  label: { fontSize: 14, fontWeight: '500', marginLeft: 4, marginTop: 12 },
  input: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
  },
  createBtn: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  createBtnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  divider: { alignItems: 'center', marginVertical: 32 },
  dividerLine: { position: 'absolute', top: 12, left: 0, right: 0, height: 1 },
  dividerText: { fontSize: 14, paddingHorizontal: 16 },
  socialRow: { flexDirection: 'row', gap: 16 },
  socialBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
  },
  socialText: { fontSize: 14, fontWeight: '500' },
  signInRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 32 },
  signInText: { fontSize: 14 },
  signInLink: { fontSize: 14, fontWeight: '600' },
});
