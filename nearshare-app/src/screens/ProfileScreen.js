import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { getTheme } from '../theme';
import { Icon } from '../components/Icon';

export default function ProfileScreen({ navigation }) {
  const { isDark } = useTheme();
  const { signOut } = useAuth();
  const theme = getTheme(isDark);

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { backgroundColor: theme.bg, borderColor: theme.cardBorder }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow_back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>Profile</Text>
        <TouchableOpacity style={styles.settingsBtn}>
          <Icon name="settings" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={[styles.avatarWrap, { borderColor: theme.primaryBg }]}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9kpHasWCiR8kM7XetCvPKGVK45dKBRyMvK87khk5v0XL0We_kaglnRsKNz7s79uUgSkHdsf2zLQOTIYEOq8ZvxnaTSlf-d74C4kxzGUCT6FzlrJicl4Is9RBbCSP2aOKC_tFFONejHP5qedX9FXXL5wmLmtn3fV25Ajz10nS0ZS4YPej0Oe5xB5wZXaNFaYGRIuBlu-HQG8He7bx32Q2vjumaXzV3f4O2VTsXMaaof2LatulnCHxdLNSJc3g6tcRXdd_V_Oztj0s' }}
              style={styles.avatar}
            />
          </View>
          <Text style={[styles.userName, { color: theme.text }]}>Alex Johnson</Text>
          <Text style={[styles.userMeta, { color: theme.textSecondary }]}>Member since 2022 • New York, NY</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={[styles.statValue, { color: theme.primary }]}>24</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Items Lent</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={[styles.statValue, { color: theme.primary }]}>12</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Items Borrowed</Text>
          </View>
        </View>

        <View style={[styles.reliabilityCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.reliabilityHeader}>
            <View style={styles.reliabilityTitle}>
              <Icon name="verified_user" size={24} color={theme.primary} />
              <Text style={[styles.reliabilityTitleText, { color: theme.text }]}>Reliability Score</Text>
            </View>
            <View style={[styles.excellentBadge, { backgroundColor: theme.emeraldBg }]}>
              <Text style={[styles.excellentText, { color: theme.emeraldText }]}>Excellent</Text>
            </View>
          </View>
          <View style={styles.reliabilityBarWrap}>
            <Text style={[styles.reliabilityLabel, { color: theme.textSecondary }]}>Trust Level</Text>
            <Text style={[styles.reliabilityValue, { color: theme.text }]}>920/1000</Text>
          </View>
          <View style={[styles.progressBg, { backgroundColor: theme.inputBg }]}>
            <View style={[styles.progressFill, { backgroundColor: theme.primary, width: '92%' }]} />
          </View>
          <Text style={[styles.reliabilityNote, { color: theme.textSecondary }]}>Top 5% of community members</Text>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>ACCOUNT SETTINGS</Text>

        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
          onPress={() => navigation.getParent()?.getParent()?.navigate('MyItems')}
        >
          <View style={[styles.menuIcon, { backgroundColor: theme.inputBg }]}>
            <Icon name="inventory_2" size={24} color={theme.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={[styles.menuTitle, { color: theme.text }]}>My Items</Text>
            <Text style={[styles.menuSub, { color: theme.textSecondary }]}>Manage your listed items</Text>
          </View>
          <Icon name="chevron_right" size={24} color={theme.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.menuIcon, { backgroundColor: theme.inputBg }]}>
            <Icon name="payments" size={24} color={theme.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={[styles.menuTitle, { color: theme.text }]}>Payment Methods</Text>
            <Text style={[styles.menuSub, { color: theme.textSecondary }]}>Manage cards and billing</Text>
          </View>
          <Icon name="chevron_right" size={24} color={theme.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.menuIcon, { backgroundColor: theme.inputBg }]}>
            <Icon name="security" size={24} color={theme.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={[styles.menuTitle, { color: theme.text }]}>Security</Text>
            <Text style={[styles.menuSub, { color: theme.textSecondary }]}>Password and 2FA settings</Text>
          </View>
          <Icon name="chevron_right" size={24} color={theme.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.menuIcon, { backgroundColor: theme.inputBg }]}>
            <Icon name="help" size={24} color={theme.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={[styles.menuTitle, { color: theme.text }]}>Help & Support</Text>
            <Text style={[styles.menuSub, { color: theme.textSecondary }]}>FAQ and contact support</Text>
          </View>
          <Icon name="chevron_right" size={24} color={theme.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuItem, styles.menuItemLogout, { backgroundColor: theme.redLight }]}
          onPress={() => signOut()}
        >
          <View style={[styles.menuIcon, { backgroundColor: 'rgba(239,68,68,0.2)' }]}>
            <Icon name="logout" size={24} color="#ef4444" />
          </View>
          <Text style={[styles.menuTitle, { color: '#ef4444' }]}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  backBtn: { width: 48, height: 48, justifyContent: 'center' },
  title: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700' },
  settingsBtn: { width: 48, height: 48, justifyContent: 'center', alignItems: 'flex-end' },
  scroll: { flex: 1 },
  scrollContent: { padding: 24, paddingBottom: 120 },
  hero: { alignItems: 'center', marginBottom: 24 },
  avatarWrap: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 4,
    padding: 4,
    marginBottom: 16,
    overflow: 'hidden',
  },
  avatar: { width: '100%', height: '100%', borderRadius: 999 },
  userName: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  userMeta: { fontSize: 14 },
  statsRow: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  statValue: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  statLabel: { fontSize: 12, fontWeight: '500', textTransform: 'uppercase' },
  reliabilityCard: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
  },
  reliabilityHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  reliabilityTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  reliabilityTitleText: { fontSize: 18, fontWeight: '700' },
  excellentBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  excellentText: { fontSize: 10, fontWeight: '700' },
  reliabilityBarWrap: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  reliabilityLabel: { fontSize: 14 },
  reliabilityValue: { fontSize: 14, fontWeight: '700' },
  progressBg: { height: 10, borderRadius: 999, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 999 },
  reliabilityNote: { fontSize: 12, fontStyle: 'italic', marginTop: 4 },
  sectionTitle: { fontSize: 12, fontWeight: '700', marginBottom: 8, marginLeft: 4 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    gap: 16,
  },
  menuItemLogout: { marginTop: 16 },
  menuIcon: { width: 40, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  menuContent: { flex: 1 },
  menuTitle: { fontSize: 16, fontWeight: '600' },
  menuSub: { fontSize: 12, marginTop: 2 },
});
