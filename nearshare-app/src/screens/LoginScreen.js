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

export default function LoginScreen({ navigation }) {
  const { isDark } = useTheme();
  const { signIn } = useAuth();
  const theme = getTheme(isDark);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: theme.bg }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.logoSection}>
            <View style={[styles.logoBox, { backgroundColor: theme.primary }]}>
              <Icon name="share_reviews" size={40} color="#fff" />
            </View>
            <Text style={[styles.title, { color: theme.text }]}>NearShare</Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              Connect and share instantly
            </Text>
          </View>

          <View style={styles.form}>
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

            <View style={styles.passwordRow}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>Password</Text>
              <TouchableOpacity>
                <Text style={[styles.forgot, { color: theme.primary }]}>Forgot password?</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.cardBorder }]}
              placeholder="Enter your password"
              placeholderTextColor={theme.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity
              style={[styles.signInBtn, { backgroundColor: theme.primary }]}
              onPress={() => signIn()}
              activeOpacity={0.8}
            >
              <Text style={styles.signInText}>Sign In</Text>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: theme.cardBorder }]} />
              <Text style={[styles.dividerText, { color: theme.textSecondary, backgroundColor: theme.card }]}>
                Or continue with
              </Text>
            </View>

            <View style={styles.socialRow}>
              <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
                <Text style={[styles.socialText, { color: theme.text }]}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
                <Icon name="ios" size={24} color={theme.text} />
                <Text style={[styles.socialText, { color: theme.text }]}>Apple</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => navigation.navigate('SignUp')} style={styles.signUpRow}>
              <Text style={[styles.signUpText, { color: theme.textSecondary }]}>
                Don't have an account?{' '}
              </Text>
              <Text style={[styles.signUpLink, { color: theme.primary }]}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 16, paddingVertical: 48 },
  card: {
    borderRadius: 12,
    padding: 32,
    borderWidth: 1,
  },
  logoSection: { alignItems: 'center', marginBottom: 40 },
  logoBox: { width: 64, height: 64, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '700', letterSpacing: -0.5 },
  subtitle: { fontSize: 14, marginTop: 4 },
  form: { gap: 4 },
  label: { fontSize: 14, fontWeight: '500', marginLeft: 4, marginTop: 12 },
  input: {
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
  },
  passwordRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  forgot: { fontSize: 12, fontWeight: '600' },
  signInBtn: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  signInText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  divider: { alignItems: 'center', marginVertical: 32 },
  dividerLine: { position: 'absolute', top: 12, left: 0, right: 0, height: 1 },
  dividerText: { fontSize: 12, paddingHorizontal: 8, textTransform: 'uppercase' },
  socialRow: { flexDirection: 'row', gap: 16 },
  socialBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
  },
  socialText: { fontSize: 14, fontWeight: '600' },
  signUpRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 32 },
  signUpText: { fontSize: 14 },
  signUpLink: { fontSize: 14, fontWeight: '700' },
});
