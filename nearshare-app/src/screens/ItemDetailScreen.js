import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../theme';
import { Icon } from '../components/Icon';

const { width } = Dimensions.get('window');

export default function ItemDetailScreen({ route, navigation }) {
  const { isDark } = useTheme();
  const theme = getTheme(isDark);
  const item = route?.params?.item || {
    name: 'Sony Alpha A7 IV Kit',
    price: 55,
    deposit: 350,
    fee: 4.5,
    total: 59.5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5VWQnPEch5cAGBp6HNa3xLBVVboC0dF5OXQBbEcInhtVBBiHEbV1dLX5rwtVPd43R-bi7vUlfzn-2CL_PhzGnhFITKiNQxNgcjY9rcLJ1_vezElVhZgOX7Cv2Vz6Cg2igJBewVGCI3Jt7YUtxuv7oDuj3Tb_A6vJQDuejcAWmlPj2j0VDL8oSY4toSCmQpffYAXuaq5NBMYZgOYgRjF2h0vr9ucqbC5_dfI2Wq9dtpbvAAy9KeUojbMUAaMrMlJDONgIW41KGOzQ',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Icon name="arrow_back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Item Details</Text>
        <TouchableOpacity style={styles.headerBtn}>
          <Icon name="share" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { backgroundColor: theme.inputBg }]}>
          <Image source={{ uri: item.image }} style={styles.heroImage} />
        </View>

        <View style={styles.content}>
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={styles.titleRow}>
              <Text style={[styles.itemName, { color: theme.text }]}>{item.name}</Text>
              <View style={[styles.availableBadge, { backgroundColor: theme.emeraldBg }]}>
                <Text style={[styles.availableText, { color: theme.emeraldText }]}>Available</Text>
              </View>
            </View>
            <View style={styles.locationRow}>
              <Icon name="location_on" size={14} color={theme.textSecondary} />
              <Text style={[styles.locationText, { color: theme.textSecondary }]}>Brooklyn, NY (1.2 miles away)</Text>
            </View>
            <View style={[styles.ownerRow, { borderColor: theme.cardBorder }]}>
              <View style={[styles.avatar, { backgroundColor: theme.primaryBg }]}>
                <Icon name="person" size={24} color={theme.primary} />
              </View>
              <View style={styles.ownerInfo}>
                <View style={styles.ownerName}>
                  <Text style={[styles.ownerNameText, { color: theme.text }]}>Alex Chen</Text>
                  <Icon name="verified" size={18} color={theme.emeraldText} />
                </View>
                <Text style={[styles.ownerMeta, { color: theme.textSecondary }]}>48 successful shares • 5.0 Rating</Text>
              </View>
            </View>
          </View>

          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>PRICING DETAILS</Text>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>Daily Rate</Text>
              <Text style={[styles.priceValue, { color: theme.primary }]}>${item.price || 55}.00</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>Security Deposit</Text>
              <Text style={[styles.priceValue, { color: theme.text }]}>${item.deposit || 350}.00</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>Service Fee</Text>
              <Text style={[styles.priceValue, { color: theme.textSecondary }]}>${item.fee || 4.5}</Text>
            </View>
            <View style={[styles.warningBox, { backgroundColor: theme.redLight }]}>
              <Icon name="info" size={20} color="#ef4444" />
              <Text style={styles.warningText}>
                Security Deposit Required. Funds are held and released 24h after safe return.
              </Text>
            </View>
          </View>

          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>ITEM DESCRIPTION</Text>
            <Text style={[styles.descText, { color: theme.textSecondary }]}>
              Professional grade mirrorless camera kit. Includes 24-70mm f/2.8 lens, 2x 128GB SD cards, and 3 batteries.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View>
          <Text style={[styles.totalLabel, { color: theme.textSecondary }]}>Total Est.</Text>
          <Text style={[styles.totalValue, { color: theme.text }]}>${item.total || 59.5}</Text>
        </View>
        <TouchableOpacity
          style={[styles.requestBtn, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('BookingCalendar', { item })}
        >
          <Text style={styles.requestBtnText}>Request to Borrow</Text>
          <Icon name="arrow_forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 48,
  },
  headerBtn: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 100 },
  hero: { width, aspectRatio: 16 / 9 },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  content: { padding: 16, marginTop: -24 },
  card: {
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
    borderWidth: 1,
  },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  itemName: { fontSize: 24, fontWeight: '700', flex: 1 },
  availableBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  availableText: { fontSize: 12, fontWeight: '700' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  locationText: { fontSize: 14 },
  ownerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  ownerInfo: { flex: 1 },
  ownerName: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ownerNameText: { fontSize: 14, fontWeight: '600' },
  ownerMeta: { fontSize: 12, marginTop: 2 },
  cardTitle: { fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 16 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  priceLabel: { fontSize: 14 },
  priceValue: { fontSize: 18, fontWeight: '700' },
  warningBox: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: 8,
    marginTop: 24,
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.2)',
  },
  warningText: { flex: 1, fontSize: 14, color: '#dc2626', fontWeight: '500' },
  descText: { fontSize: 14, lineHeight: 22 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 16,
    borderTopWidth: 1,
  },
  totalLabel: { fontSize: 12, fontWeight: '700' },
  totalValue: { fontSize: 20, fontWeight: '700' },
  requestBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
  },
  requestBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
