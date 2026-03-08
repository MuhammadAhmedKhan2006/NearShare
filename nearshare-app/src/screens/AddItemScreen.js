import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../theme';
import { Icon } from '../components/Icon';

export default function AddItemScreen({ navigation }) {
  const { isDark } = useTheme();
  const theme = getTheme(isDark);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [dailyPrice, setDailyPrice] = useState('');
  const [deposit, setDeposit] = useState('');

  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      <View style={[styles.header, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow_back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>List New Item</Text>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Item Photos</Text>
            <TouchableOpacity
              style={[styles.uploadArea, { borderColor: theme.primary + '4D', backgroundColor: theme.primaryBg }]}
            >
              <View style={[styles.uploadIcon, { backgroundColor: theme.card }]}>
                <Icon name="add_a_photo" size={32} color={theme.primary} />
              </View>
              <Text style={[styles.uploadTitle, { color: theme.text }]}>Upload Hero Image</Text>
              <Text style={[styles.uploadSub, { color: theme.textSecondary }]}>Drag and drop or tap to select</Text>
              <TouchableOpacity style={[styles.chooseBtn, { backgroundColor: theme.primary }]}>
                <Text style={styles.chooseBtnText}>Choose Image</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Item Name</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.cardBorder }]}
              placeholder="e.g. Sony A7III Mirrorless Camera"
              placeholderTextColor={theme.textSecondary}
              value={name}
              onChangeText={setName}
            />
            <Text style={[styles.label, { color: theme.textSecondary }]}>Description</Text>
            <TextInput
              style={[styles.textArea, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.cardBorder }]}
              placeholder="Describe the item condition, technical specs..."
              placeholderTextColor={theme.textSecondary}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
            <Text style={[styles.label, { color: theme.textSecondary }]}>Category</Text>
            <View style={[styles.selectWrap, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
              <Text style={[styles.selectPlaceholder, { color: theme.textSecondary }]}>Select a category</Text>
              <Icon name="expand_more" size={24} color={theme.textSecondary} />
            </View>
          </View>

          <View style={styles.priceRow}>
            <View style={styles.priceField}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>Daily Price</Text>
              <View style={[styles.priceInput, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
                <Text style={[styles.dollar, { color: theme.textSecondary }]}>$</Text>
                <TextInput
                  style={[styles.priceText, { color: theme.text }]}
                  placeholder="0.00"
                  placeholderTextColor={theme.textSecondary}
                  value={dailyPrice}
                  onChangeText={setDailyPrice}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>
            <View style={styles.priceField}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>Security Deposit</Text>
              <View style={[styles.priceInput, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
                <Text style={[styles.dollar, { color: theme.textSecondary }]}>$</Text>
                <TextInput
                  style={[styles.priceText, { color: theme.text }]}
                  placeholder="0.00"
                  placeholderTextColor={theme.textSecondary}
                  value={deposit}
                  onChangeText={setDeposit}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>
          </View>

          <View style={[styles.infoBox, { backgroundColor: theme.primaryBg, borderColor: theme.primary + '1A' }]}>
            <Icon name="info" size={20} color={theme.primary} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              By listing this item, you agree to our{' '}
              <Text style={{ color: theme.primary, fontWeight: '600' }}>Rental Policy</Text> and confirm that the item is in good working condition.
            </Text>
          </View>
        </ScrollView>

        <View style={[styles.footer, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <TouchableOpacity
            style={[styles.listBtn, { backgroundColor: theme.primary }]}
            onPress={() => {
              if (navigation.canGoBack()) navigation.goBack();
              else navigation.getParent()?.navigate('MainTabs');
            }}
          >
            <Text style={styles.listBtnText}>List Item</Text>
            <Icon name="check_circle" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', marginRight: 40 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 100 },
  section: { marginBottom: 24 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  uploadArea: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  uploadIcon: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  uploadTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  uploadSub: { fontSize: 14, marginBottom: 16 },
  chooseBtn: { paddingHorizontal: 24, paddingVertical: 8, borderRadius: 8 },
  chooseBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  input: { height: 56, borderRadius: 12, paddingHorizontal: 16, fontSize: 16, borderWidth: 1, marginTop: 8 },
  textArea: { borderRadius: 12, padding: 16, fontSize: 16, borderWidth: 1, marginTop: 8, minHeight: 100, textAlignVertical: 'top' },
  selectWrap: {
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    marginTop: 8,
  },
  selectPlaceholder: { fontSize: 16 },
  priceRow: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  priceField: { flex: 1 },
  priceInput: {
    height: 56,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    borderWidth: 1,
    marginTop: 8,
  },
  dollar: { fontSize: 16, fontWeight: '500', marginRight: 4 },
  priceText: { flex: 1, fontSize: 16 },
  infoBox: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'flex-start',
  },
  infoText: { flex: 1, fontSize: 14, lineHeight: 22 },
  footer: {
    padding: 16,
    borderTopWidth: 1,
  },
  listBtn: {
    height: 56,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  listBtnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
