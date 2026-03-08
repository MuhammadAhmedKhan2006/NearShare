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

export default function MyBookingsScreen({ navigation }) {
  const { isDark } = useTheme();
  const theme = getTheme(isDark);
  const [activeTab, setActiveTab] = useState('Active');

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { backgroundColor: theme.bg, borderColor: theme.cardBorder }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Icon name="arrow_back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.text }]}>My Bookings</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={[styles.tabs, { borderColor: theme.cardBorder }]}>
          <TouchableOpacity
            onPress={() => setActiveTab('Active')}
            style={[styles.tab, activeTab === 'Active' && { borderBottomColor: theme.primary }]}
          >
            <Text style={[styles.tabText, { color: activeTab === 'Active' ? theme.primary : theme.textSecondary }]}>Active</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('History')}
            style={[styles.tab, activeTab === 'History' && { borderBottomColor: theme.primary }]}
          >
            <Text style={[styles.tabText, { color: activeTab === 'History' ? theme.primary : theme.textSecondary }]}>History</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>ACTIVE NOW</Text>

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArTJ-U_2mxvqiLmNbmkZYVvfDpOz15vhZDnaB175swXs73G7GYI6pFMEBKKlwx5wviJg7HRYFXjIC5cahkceTIVmeMlqHIzeKrZsFo9SBGMnaHqOFXVB-4Hjh4ijK6i8RjaambdGw_3g5ugJYz9h4avIyhC-UKmjtPX23iuU-vCLNMN5Gf_otTYSIVARhMnVbosV5Xyyv9VQn35ZFX1mfP6C62wUF-RCFKuTXZRBIlE-WQAdGWV7xLT8oikUOqiNGFJqVEezUK9t8' }}
            style={styles.cardImage}
          />
          <View style={styles.cardContent}>
            <View style={styles.cardHeader}>
              <View>
                <View style={[styles.statusChip, { backgroundColor: theme.inputBg }]}>
                  <Text style={[styles.statusChipText, { color: theme.textSecondary }]}>Status: In-Use</Text>
                </View>
                <Text style={[styles.cardTitle, { color: theme.text }]}>Tesla Model 3 Long Range</Text>
              </View>
              <Text style={[styles.cardPrice, { color: theme.primary }]}>$12/hr</Text>
            </View>
            <View style={styles.locationRow}>
              <Icon name="location_on" size={14} color={theme.textSecondary} />
              <Text style={[styles.locationText, { color: theme.textSecondary }]}>Downtown Hub, Zone A-12</Text>
            </View>
            <View style={styles.cardBtns}>
              <TouchableOpacity style={[styles.cardBtnOutlined, { borderColor: theme.cardBorder }]}>
                <Text style={[styles.cardBtnText, { color: theme.text }]}>Lock/Unlock</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.cardBtnFilled, { backgroundColor: theme.primary }]}>
                <Text style={styles.cardBtnFilledText}>Manage Booking</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_3MqijgCMN3ATN6psC1uPU4sJkr_CVKystfUKPjr2tvg2UrKFPEWlgSZG1rKX6gJZokG0t22aJ3WD4mkbkM7NJTtz6RA7V-mhbvw2DaWT_nnfutJ2n9cAF294N6yv46_r9mn-44NZqczTftOBuXgX17bFOZ5cY7fxFtrUyQl7Ke4x1E8Fo4TiCSutpFLp6mlvB04DqYJmrr-hSqDtTS907UvisB1JKQWZrBdD761oNKAMzBQCH9pgDM2iTftXu7Wsso-XOdfwCqI' }}
            style={styles.cardImage}
          />
          <View style={styles.cardContent}>
            <View style={styles.cardHeader}>
              <View>
                <View style={[styles.statusChipGreen, { backgroundColor: theme.emeraldBg }]}>
                  <Text style={[styles.statusChipGreenText, { color: theme.emeraldText }]}>Due in 45 mins</Text>
                </View>
                <Text style={[styles.cardTitle, { color: theme.text }]}>DJI Mavic Air 2 Combo</Text>
              </View>
              <Text style={[styles.cardPrice, { color: theme.primary }]}>$45/day</Text>
            </View>
            <View style={styles.locationRow}>
              <Icon name="schedule" size={14} color={theme.textSecondary} />
              <Text style={[styles.locationText, { color: theme.textSecondary }]}>Return by 5:00 PM Today</Text>
            </View>
            <View style={styles.cardBtns}>
              <TouchableOpacity style={[styles.cardBtnOutlined, { borderColor: theme.cardBorder }]}>
                <Text style={[styles.cardBtnText, { color: theme.text }]}>Extend</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.returnBtn, { backgroundColor: theme.emeraldText }]}>
                <Text style={styles.returnBtnText}>Return Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>RECENT HISTORY</Text>

        <View style={[styles.historyCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFlYqKJtxhL22dkgmzvt4-HO_jbXEJ22EuXg9DpWEMAKGUgC4y9R3PuqOgQ9ts3-17fTBs6vzgYenbFa5IKdYaFjLdpQvA_zJ10EkSby9a-Rp6W50Cc-_RaV-ebzHjmMsIYJ5__zXp2hbzpHnqYzoBfDoZCxxAoRN9zCG2jOFJ6f5CMYIlJZGDon2N4kIzo49bM2QwZ1n9QMolkvDoRb6zhKEIbi5epuiTml0P-udDQuy-kShDtmGE7eEBJM4eaKfLXO7caLJeGug' }}
            style={styles.historyImage}
          />
          <View style={styles.historyInfo}>
            <Text style={[styles.historyTitle, { color: theme.text }]}>Apple iMac 27" 5K</Text>
            <Text style={[styles.historyId, { color: theme.textSecondary }]}>TRANSACTION ID: #NS-99210</Text>
            <Text style={[styles.historyDate, { color: theme.textSecondary }]}>2023-11-15 09:30:12</Text>
          </View>
          <View style={styles.historyRight}>
            <Text style={[styles.historyAmount, { color: theme.text }]}>$120.00</Text>
            <Text style={[styles.historyStatus, { color: theme.textSecondary }]}>COMPLETED</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16, borderBottomWidth: 1 },
  headerTop: { flexDirection: 'row', alignItems: 'center' },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  title: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', marginRight: 40 },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    alignItems: 'center',
  },
  tabText: { fontSize: 14, fontWeight: '700' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 120 },
  sectionLabel: { fontSize: 12, fontWeight: '600', marginBottom: 12, marginTop: 8 },
  card: { borderRadius: 12, overflow: 'hidden', marginBottom: 16, borderWidth: 1 },
  cardImage: { height: 192, width: '100%', resizeMode: 'cover' },
  cardContent: { padding: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  statusChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, marginBottom: 4 },
  statusChipText: { fontSize: 12, fontWeight: '500' },
  statusChipGreen: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, marginBottom: 4 },
  statusChipGreenText: { fontSize: 12, fontWeight: '500' },
  cardTitle: { fontSize: 18, fontWeight: '700' },
  cardPrice: { fontSize: 16, fontWeight: '700' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 12 },
  locationText: { fontSize: 14 },
  cardBtns: { flexDirection: 'row', gap: 8 },
  cardBtnOutlined: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBtnText: { fontSize: 14, fontWeight: '500' },
  cardBtnFilled: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBtnFilledText: { color: '#fff', fontSize: 14, fontWeight: '500' },
  returnBtn: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  returnBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 16,
  },
  historyImage: { width: 64, height: 64, borderRadius: 8 },
  historyInfo: { flex: 1 },
  historyTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  historyId: { fontSize: 10 },
  historyDate: { fontSize: 12, marginTop: 4 },
  historyRight: { alignItems: 'flex-end' },
  historyAmount: { fontSize: 16, fontWeight: '700' },
  historyStatus: { fontSize: 10, fontWeight: '700', marginTop: 4 },
});
