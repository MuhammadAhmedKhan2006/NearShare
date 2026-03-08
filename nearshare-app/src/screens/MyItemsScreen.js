import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../theme';
import { Icon } from '../components/Icon';

const ITEMS = [
  { id: 1, name: 'Specialized Mountain Bike', category: 'Outdoor', status: 'Available', price: '$25 / day', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxfg-opfUUZYkpNh6T7TQBEj_L--N6X7lLbG64yn0FUB7dT7mQYM2sBXywRWCfEJxT0H2JQtN5B1Y2r7vwzJvG4pKQoepCEPZBiJr-I-3htGdEskyaFAvSb2D4MYO9OHNW5Uah0NTnoi0lzi5aQi1Egs35z0XY3AwXm6UXiNi8STmEkYVE5hwcJ-jg1Ik-j5SHwEzK0AOQ753XcG5cTO2oRdkrY-8CuxU7sg851aMZya7bC7h-ZKbGM2BxKDES8HHGLzlOn1u4HSQ', isLent: false },
  { id: 2, name: 'Sony A7IV Camera Kit', category: 'Electronics', status: 'Lent', price: 'Due back: Oct 24', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDc_PgtygWHXf523zgQUsbmUEsPmKOqCRObMoFVxyp3KQqTaAD0ohZtcoulIC8w4G_yHyqGDZG3HNHNnnaM-QCNGGrIR8iA839Kscf6FrpWdaoDwvKcivImLIHbg3TThVtFlrOmZicBBmDsxcDN5GmE1hm7H2G_HWFN07BKWTfTQ3NWkC0Zcq02p_w_AqB0IU7GISeTZbH1qcAtqu4eyMAJW4hHD0bl2AMPJdKzpk-HB8wzj4sIcZey3dV9CY_8Z0UeLJXW520Rhb4', isLent: true },
  { id: 3, name: 'DeWalt Power Drill', category: 'Tools', status: 'Available', price: '$12 / day', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqGzHl713gPuuP7ooOUkv1dO45MsjmGRhnhQAnAL1i9iSSzFnxmoMeM8T17IBULY6DpNAapbegiOnc2HQ2xkRBwIqtTC70dmN16sr239bxaTVwYJg5wYJNRr4crekNh_8jjF5f4QaOH0X8bRkzMELJ6fAFHFeQAk4xuS4B0ryRlPPZ-4H3dyFFvaRFQSfuKwAHcJ99W7sYIb5pBVTMo6rTLBU7HLuAiciJ2LVL-nZn7uo08Nb42J6pLqnU_PjBEsy6bgdZCA3VoAw', isLent: false },
];

export default function MyItemsScreen({ navigation }) {
  const { isDark } = useTheme();
  const theme = getTheme(isDark);
  const [activeTab, setActiveTab] = useState('Listed');

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { backgroundColor: theme.bg, borderColor: theme.cardBorder }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Icon name="arrow_back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.text }]}>My Items</Text>
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: theme.primary }]}
            onPress={() => navigation.navigate('AddItem')}
          >
            <Icon name="add" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.tabs}>
          <TouchableOpacity
            onPress={() => setActiveTab('Listed')}
            style={[styles.tab, activeTab === 'Listed' && styles.tabActive]}
          >
            <View style={[styles.tabUnderline, activeTab === 'Listed' && { borderBottomColor: theme.primary }]} />
            <Text style={[styles.tabText, { color: activeTab === 'Listed' ? theme.primary : theme.textSecondary }]}>Listed</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('History')}
            style={[styles.tab, activeTab === 'History' && styles.tabActive]}
          >
            <View style={[styles.tabUnderline, activeTab === 'History' && { borderBottomColor: theme.primary }]} />
            <Text style={[styles.tabText, { color: activeTab === 'History' ? theme.primary : theme.textSecondary }]}>History</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.searchBar, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <Icon name="search" size={20} color={theme.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Search my items..."
          placeholderTextColor={theme.textSecondary}
        />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {ITEMS.map((item) => (
          <View key={item.id} style={[styles.itemCard, { backgroundColor: theme.card, borderColor: theme.cardBorder, opacity: item.isLent ? 0.9 : 1 }]}>
            <View style={styles.itemRow}>
              <Image source={{ uri: item.image }} style={[styles.itemImage, item.isLent && styles.itemImageGrayscale]} />
              <View style={styles.itemInfo}>
                <View style={styles.itemHeader}>
                  <Text style={[styles.category, { color: theme.textSecondary }]}>{item.category}</Text>
                  <View style={[
                    styles.statusBadge,
                    item.status === 'Available' ? { backgroundColor: theme.emeraldBg } : { backgroundColor: theme.inputBg },
                  ]}>
                    <Text style={[
                      styles.statusText,
                      { color: item.status === 'Available' ? theme.emeraldText : theme.textSecondary },
                    ]}>{item.status}</Text>
                  </View>
                </View>
                <Text style={[styles.itemName, { color: theme.text }]}>{item.name}</Text>
                <Text style={[styles.itemPrice, { color: theme.textSecondary }]}>{item.price}</Text>
                <TouchableOpacity style={[styles.quickEdit, { backgroundColor: theme.primaryBg }]}>
                  <Icon name="edit" size={14} color={theme.primary} />
                  <Text style={[styles.quickEditText, { color: theme.primary }]}>Quick-Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={[styles.deleteRow, { borderColor: theme.cardBorder }]}>
              <View style={styles.deleteLeft}>
                <Icon name="delete" size={18} color={theme.textSecondary} />
                <Text style={[styles.deleteText, { color: theme.textSecondary }]}>Delete Item</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16, borderBottomWidth: 1 },
  headerTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  title: { flex: 1, fontSize: 20, fontWeight: '700' },
  addBtn: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  tabs: { flexDirection: 'row', gap: 32 },
  tab: { paddingBottom: 12, paddingTop: 8 },
  tabActive: {},
  tabUnderline: { position: 'absolute', bottom: 0, left: 0, right: 0, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabText: { fontSize: 14, fontWeight: '700' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 8,
    borderWidth: 1,
  },
  searchInput: { flex: 1, fontSize: 14, padding: 0 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 120 },
  itemCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  itemRow: { flexDirection: 'row', gap: 16 },
  itemImage: { width: 96, height: 96, borderRadius: 8 },
  itemImageGrayscale: { opacity: 0.7 },
  itemInfo: { flex: 1 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  category: { fontSize: 12, fontWeight: '500', textTransform: 'uppercase' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  statusText: { fontSize: 12, fontWeight: '600' },
  itemName: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  itemPrice: { fontSize: 14, marginBottom: 8 },
  quickEdit: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  quickEditText: { fontSize: 12, fontWeight: '700' },
  deleteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  deleteLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  deleteText: { fontSize: 14, fontWeight: '500' },
});
