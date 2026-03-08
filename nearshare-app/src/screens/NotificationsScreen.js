import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../theme';
import { Icon } from '../components/Icon';

const NOTIFICATIONS = [
  {
    id: 1,
    type: 'Returns',
    time: '2m ago',
    title: 'Return Confirmed',
    body: 'The mountain bike has been successfully returned and inspected by the owner.',
    icon: 'inventory_2',
    iconBg: 'green',
  },
  {
    id: 2,
    type: 'Bookings',
    time: '3h ago',
    title: 'Request Approved',
    body: 'Your request for "Professional Drone Kit" has been accepted. Pick up is scheduled for tomorrow at 10 AM.',
    icon: 'schedule',
    iconBg: 'blue',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsmmmZx5D5yGQN2sY-FX4VmGwXZQQMMetmSiubkDijvOm8pDLR66fLunJgUZibmVD5vAfW_wvkyISzynquq68rOXlRo3BaNzpdEBJBBiLlvxwRqos7GKwNz0r2vAm1zDbm3Bkq4LzUVBB-9sOQ5mbBzp8B2xp0d5h9JHgZ_TU_3g5Orm_WAcn7vBSLtJmw1Yqo-o7i3qMgJfwcxvLJdTshbywCJu7nRdC-UapYsRxQ6hpG7LU6k0OGoogVc0hZ6ytkYW3iEO79pDA',
  },
  {
    id: 3,
    type: 'Security',
    time: '1d ago',
    title: 'Deposit Released',
    body: 'The $50.00 security deposit for the "Camping Tent" has been released back to your original payment method.',
    icon: 'shield',
    iconBg: 'primary',
  },
  {
    id: 4,
    type: 'System',
    time: '1d ago',
    title: 'Price Drop Alert',
    body: 'An item in your wishlist "Inflatable Kayak" just dropped in rental price by 15%.',
    icon: 'info',
    iconBg: 'amber',
  },
];

export default function NotificationsScreen({ navigation }) {
  const { isDark } = useTheme();
  const theme = getTheme(isDark);
  const [activeFilter, setActiveFilter] = useState('All');

  const getIconBg = (bg) => {
    if (bg === 'green') return theme.emeraldBg;
    if (bg === 'blue') return 'rgba(59, 130, 246, 0.2)';
    if (bg === 'primary') return theme.primaryBg;
    if (bg === 'amber') return 'rgba(245, 158, 11, 0.2)';
    return theme.primaryBg;
  };

  const getIconColor = (bg) => {
    if (bg === 'green') return theme.emeraldText;
    if (bg === 'blue') return '#2563eb';
    if (bg === 'primary') return theme.primary;
    if (bg === 'amber') return '#d97706';
    return theme.primary;
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow_back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>Notifications</Text>
        <TouchableOpacity style={styles.moreBtn}>
          <Icon name="more_vert" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <View style={[styles.filters, { borderColor: theme.cardBorder }]}>
        {['All', 'Bookings', 'Returns'].map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setActiveFilter(f)}
            style={[styles.filterTab, activeFilter === f && { borderBottomColor: theme.primary }]}
          >
            <Text style={[styles.filterText, { color: activeFilter === f ? theme.primary : theme.textSecondary }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.sectionLabel, { color: theme.text }]}>TODAY</Text>
        {NOTIFICATIONS.filter((n) => n.id <= 2).map((n) => (
          <View key={n.id} style={[styles.notifCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={[styles.notifIcon, { backgroundColor: getIconBg(n.iconBg) }]}>
              <Icon name={n.icon} size={24} color={getIconColor(n.iconBg)} />
            </View>
            <View style={styles.notifContent}>
              <View style={styles.notifHeader}>
                <Text style={[styles.notifMeta, { color: theme.textSecondary }]}>{n.type} • {n.time}</Text>
                {n.id === 1 && <View style={[styles.unreadDot, { backgroundColor: theme.primary }]} />}
              </View>
              <Text style={[styles.notifTitle, { color: theme.text }]}>{n.title}</Text>
              <Text style={[styles.notifBody, { color: theme.textSecondary }]}>{n.body}</Text>
              {n.thumbnail && (
                <View style={[styles.thumbnailWrap, { backgroundColor: theme.inputBg }]}>
                  <Image source={{ uri: n.thumbnail }} style={styles.thumbnail} />
                  <View style={styles.thumbnailInfo}>
                    <Text style={[styles.thumbnailTitle, { color: theme.text }]}>Professional Drone Kit</Text>
                    <Text style={[styles.thumbnailSub, { color: theme.textSecondary }]}>Pick up: Central Park Station</Text>
                  </View>
                </View>
              )}
              {n.id === 1 && (
                <View style={styles.notifBtns}>
                  <TouchableOpacity style={[styles.notifBtnPrimary, { backgroundColor: theme.primary }]}>
                    <Text style={styles.notifBtnPrimaryText}>View Details</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.notifBtnSecondary, { backgroundColor: theme.inputBg }]}>
                    <Text style={[styles.notifBtnSecondaryText, { color: theme.text }]}>Rate Owner</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        ))}

        <Text style={[styles.sectionLabel, { color: theme.text }]}>YESTERDAY</Text>
        {NOTIFICATIONS.filter((n) => n.id > 2).map((n) => (
          <View key={n.id} style={[styles.notifCard, styles.notifCardOld, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={[styles.notifIcon, { backgroundColor: getIconBg(n.iconBg) }]}>
              <Icon name={n.icon} size={24} color={getIconColor(n.iconBg)} />
            </View>
            <View style={styles.notifContent}>
              <Text style={[styles.notifMeta, { color: theme.textSecondary }]}>{n.type} • {n.time}</Text>
              <Text style={[styles.notifTitle, { color: theme.text }]}>{n.title}</Text>
              <Text style={[styles.notifBody, { color: theme.textSecondary }]}>{n.body}</Text>
            </View>
          </View>
        ))}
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
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  title: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700' },
  moreBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-end' },
  filters: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingHorizontal: 16,
  },
  filterTab: {
    paddingVertical: 12,
    marginRight: 24,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  filterText: { fontSize: 14, fontWeight: '700' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 120 },
  sectionLabel: { fontSize: 14, fontWeight: '700', marginBottom: 12, marginTop: 24 },
  notifCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    gap: 16,
  },
  notifCardOld: { opacity: 0.8 },
  notifIcon: { width: 48, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  notifContent: { flex: 1 },
  notifHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  notifMeta: { fontSize: 12, fontWeight: '500', marginBottom: 4 },
  unreadDot: { width: 8, height: 8, borderRadius: 4 },
  notifTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  notifBody: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  thumbnailWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    gap: 12,
    marginBottom: 12,
  },
  thumbnail: { width: 40, height: 40, borderRadius: 8 },
  thumbnailInfo: { flex: 1 },
  thumbnailTitle: { fontSize: 12, fontWeight: '700' },
  thumbnailSub: { fontSize: 10 },
  notifBtns: { flexDirection: 'row', gap: 8 },
  notifBtnPrimary: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 8 },
  notifBtnPrimaryText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  notifBtnSecondary: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 8 },
  notifBtnSecondaryText: { fontSize: 12, fontWeight: '700' },
});
