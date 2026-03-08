import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../theme';
import { Icon } from '../components/Icon';
import { IconButton } from '../components/IconButton';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

const CATEGORIES = [
  { name: 'Tools', icon: 'construction', color: '#ea580c' },
  { name: 'Electronics', icon: 'devices', color: '#2563eb' },
  { name: 'Books', icon: 'menu_book', color: '#7c3aed' },
  { name: 'Sports', icon: 'sports_tennis', color: '#16a34a' },
  { name: 'Baby', icon: 'stroller', color: '#db2777' },
];

const ITEMS = [
  { id: 1, name: 'Cordless Power Drill', price: 12, distance: '0.2 km', rating: 4.9, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCukd0bRwJNSAKN_BzCkBj4ze5x5LtsmWAOEiNv_aHm3wN4Kvg_razrntXEXGS_x2XmiPdAs-_ihM_O-6I6K-1cN5Xz3YkwEbO48HUXlE_VUt255K0f643uOUAH2LFAVJVh0bpa0M8Unj7MqBFzAI2KN1JyVDZKQqS5kTcsDH0AYNC4ghlDSyZ3CA3u4O7NtNtChCEHb2DT4TuktPQXWORknCYVN1KthgRxIS2Ol2rsrfh8cxBLKPTpP7YYVRDfC5a0Ay8QbUnPPms' },
  { id: 2, name: 'UI/UX Design Book', price: 3, distance: '0.4 km', rating: 5.0, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNCyf7FqlZSl6CEKsi36W_mI4BY1IrdJbImG8VJgEWl3ZZeg9Sj63hSfiN8wd_gBrZVF9Pbde1GDZoaLs5mueHmS6K6m3Q615wrvUk1hqMbvBWIIguvnUmkuHOkwdlVvltpQl-vvI-K5ynVg_XNRjZjzQwivqjnZqOtbflnLQhqL2Q7ih30U6dstcWeVn_zS2IYG2pXJetFNOIxt5e5sCF5fTniyPrji-3GMhKJ9J9W2F-IxzTlkKDPl69-0piYrsy3kHwNI3LnIo' },
  { id: 3, name: 'Instant Camera', price: 8, distance: '0.5 km', rating: 4.7, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQKtGicq49SF9t0JMyh19-6rfpzC30AZn1rIWpxsdGPoDkPaAPZmzz3kujA1_jhNFLWDofd1EYbCE-en6DPO6vdytC_cwkgdXBcrKrf32GQWdxUqtAHpzlDdS_MkLiMwBoSiEKP6mVKXMgfAjOzJnNxEGWw6vWnsY65Sn2SAQ1Umb2IMFePsS7b_qaindqKg6ZbaW_dUDOrq3gtaHutqfnzDpXSjXOEciHdigbx8-TDPU_BFBRnSyKnuFqtcftsBv1fpSMJOMvB3I' },
];

export default function HomeScreen({ navigation }) {
  const { isDark, toggleTheme } = useTheme();
  const theme = getTheme(isDark);

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <View style={styles.headerTop}>
          <View style={styles.logoRow}>
            <View style={[styles.logoBox, { backgroundColor: theme.primary }]}>
              <Icon name="share_location" size={24} color="#fff" />
            </View>
            <Text style={[styles.title, { color: theme.text }]}>NearShare</Text>
          </View>
          <View style={styles.headerBtns}>
            <TouchableOpacity
              onPress={toggleTheme}
              style={[styles.iconCircle, { backgroundColor: theme.inputBg }]}
            >
              <Icon name={isDark ? 'light_mode' : 'dark_mode'} size={22} color={theme.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Notifications')}
              style={[styles.iconCircle, { backgroundColor: theme.inputBg }]}
            >
              <Icon name="notifications" size={22} color={theme.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchSection}>
          <View style={[styles.searchBox, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Icon name="search" size={20} color={theme.textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: theme.text }]}
              placeholder="Search items nearby"
              placeholderTextColor={theme.textSecondary}
            />
          </View>
          <View style={styles.filterRow}>
            <TouchableOpacity style={[styles.filterChip, { backgroundColor: theme.primaryBg }]}>
              <Icon name="location_on" size={14} color={theme.primary} />
              <Text style={[styles.filterChipText, { color: theme.primary }]}>0.5 km away</Text>
              <Icon name="expand_more" size={14} color={theme.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.filterChipAlt, { backgroundColor: theme.inputBg }]}>
              <Icon name="tune" size={14} color={theme.textSecondary} />
              <Text style={[styles.filterChipAltText, { color: theme.textSecondary }]}>Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Categories</Text>
            <TouchableOpacity><Text style={[styles.viewAll, { color: theme.primary }]}>View all</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity key={cat.name} style={styles.categoryItem}>
                <View style={[styles.categoryIcon, { backgroundColor: cat.color + '20' }]}>
                  <Icon name={cat.icon} size={28} color={cat.color} />
                </View>
                <Text style={[styles.categoryName, { color: theme.text }]}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text, marginBottom: 16 }]}>Nearby Items</Text>

        {ITEMS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.itemCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
            onPress={() => navigation.navigate('ItemDetail', { item })}
            activeOpacity={0.8}
          >
            <View style={styles.itemImageWrap}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={[styles.ratingBadge, { backgroundColor: theme.card + 'E6' }]}>
                <Icon name="star" size={12} color={theme.primary} />
                <Text style={[styles.ratingText, { color: theme.text }]}>{item.rating}</Text>
              </View>
            </View>
            <View style={styles.itemContent}>
              <View style={styles.itemHeader}>
                <Text style={[styles.itemName, { color: theme.text }]}>{item.name}</Text>
                <View style={[styles.availableBadge, { backgroundColor: theme.emeraldBg }]}>
                  <Text style={[styles.availableText, { color: theme.emeraldText }]}>Available</Text>
                </View>
              </View>
              <View style={styles.itemLocation}>
                <Icon name="location_on" size={14} color={theme.textSecondary} />
                <Text style={[styles.distanceText, { color: theme.textSecondary }]}>{item.distance} away</Text>
              </View>
              <View style={styles.itemFooter}>
                <View style={styles.priceRow}>
                  <Text style={[styles.price, { color: theme.primary }]}>${item.price}</Text>
                  <Text style={[styles.perDay, { color: theme.textSecondary }]}>/day</Text>
                </View>
                <TouchableOpacity
                  style={[styles.borrowBtn, { backgroundColor: theme.primary }]}
                  onPress={() => navigation.navigate('ItemDetail', { item })}
                >
                  <Text style={styles.borrowBtnText}>Borrow</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.fabContainer}>
        <TouchableOpacity
          style={[styles.fab, { backgroundColor: theme.primary }]}
          onPress={() => navigation.getParent()?.getParent()?.navigate('AddItem')}
        >
          <Icon name="add" size={32} color="#fff" />
        </TouchableOpacity>
        <Text style={[styles.fabLabel, { color: theme.primary }]}>LEND AN ITEM</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 8 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBox: { width: 40, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '700' },
  headerBtns: { flexDirection: 'row', gap: 8 },
  iconCircle: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  searchSection: { gap: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 16,
    height: 48,
    borderRadius: 12,
    gap: 12,
    borderWidth: 0,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: { flex: 1, fontSize: 16 },
  filterRow: { flexDirection: 'row', gap: 8 },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 4,
  },
  filterChipText: { fontSize: 14, fontWeight: '500' },
  filterChipAlt: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 4,
  },
  filterChipAltText: { fontSize: 14, fontWeight: '500' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 140 },
  categoriesSection: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  viewAll: { fontSize: 14, fontWeight: '600' },
  categoriesScroll: { marginHorizontal: -16, paddingHorizontal: 16 },
  categoryItem: { alignItems: 'center', marginRight: 16, minWidth: 72 },
  categoryIcon: { width: 64, height: 64, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  categoryName: { fontSize: 12, fontWeight: '500' },
  itemCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
  },
  itemImageWrap: { height: 192, position: 'relative' },
  itemImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  ratingText: { fontSize: 12, fontWeight: '700' },
  itemContent: { padding: 16 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  itemName: { fontSize: 18, fontWeight: '700', flex: 1 },
  availableBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  availableText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  itemLocation: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 12 },
  distanceText: { fontSize: 14 },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  price: { fontSize: 20, fontWeight: '700' },
  perDay: { fontSize: 12, fontWeight: '500' },
  borrowBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  borrowBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  fabContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingBottom: 100,
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5048e5',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  fabLabel: { fontSize: 10, fontWeight: '700', marginTop: 8 },
});
