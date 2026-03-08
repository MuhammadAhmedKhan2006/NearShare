import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getTheme } from '../theme';
import { Icon } from '../components/Icon';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const DATES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];
const TIME_SLOTS = ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM', '07:00 PM'];

export default function BookingCalendarScreen({ route, navigation }) {
  const { isDark } = useTheme();
  const theme = getTheme(isDark);
  const [selectedTime, setSelectedTime] = useState('09:00 AM');

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow_back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Book NearShare</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.calendarCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.calendarHeader}>
            <TouchableOpacity style={styles.calNav}><Icon name="chevron_left" size={24} color={theme.text} /></TouchableOpacity>
            <Text style={[styles.monthTitle, { color: theme.text }]}>October 2023</Text>
            <TouchableOpacity style={styles.calNav}><Icon name="chevron_right" size={24} color={theme.text} /></TouchableOpacity>
          </View>
          <View style={styles.daysRow}>
            {DAYS.map((d) => (
              <Text key={d} style={[styles.dayLabel, { color: theme.textSecondary }]}>{d}</Text>
            ))}
          </View>
          <View style={styles.datesGrid}>
            {[0, 0, 0, 0].map((_, i) => <View key={`e${i}`} style={styles.dateCell} />)}
            {DATES.map((d) => {
              const isSelected = d >= 5 && d <= 8;
              const isStart = d === 5;
              const isEnd = d === 8;
              const isDisabled = d >= 24 && d <= 25;
              return (
                <TouchableOpacity
                  key={d}
                  style={[
                    styles.dateCell,
                    isSelected && { backgroundColor: isStart || isEnd ? theme.primary : theme.primaryBg },
                    isStart && styles.dateStart,
                    isEnd && styles.dateEnd,
                  ]}
                >
                  <Text style={[
                    { color: theme.text },
                    isSelected && (isStart || isEnd) && { color: '#fff' },
                    isDisabled && { color: theme.textSecondary, opacity: 0.5 },
                  ]}>{d}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>Select Time Slot</Text>
        <View style={styles.timeRow}>
          {TIME_SLOTS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.timeBtn,
                { borderColor: t === selectedTime ? theme.primary : theme.cardBorder, backgroundColor: t === selectedTime ? theme.primary : theme.card },
                t === '07:00 PM' && styles.timeDisabled,
              ]}
              onPress={() => t !== '07:00 PM' && setSelectedTime(t)}
              disabled={t === '07:00 PM'}
            >
              <Text style={[
                { color: theme.text },
                t === selectedTime && { color: '#fff' },
                t === '07:00 PM' && { opacity: 0.5 },
              ]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>Booking Summary</Text>
        <View style={[styles.summaryCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Service Duration</Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>3 Days, 2 Nights</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Base Price</Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>$120.00</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Service Fee</Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>$12.50</Text>
          </View>
          <View style={[styles.summaryDivider, { borderColor: theme.cardBorder }]} />
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryTotalLabel, { color: theme.text }]}>Total Price</Text>
            <Text style={[styles.summaryTotalValue, { color: theme.primary }]}>$132.50</Text>
          </View>
          <View style={[styles.depositBox, { backgroundColor: theme.primaryBg }]}>
            <View style={styles.summaryRow}>
              <Text style={[styles.depositLabel, { color: theme.primary }]}>Required Deposit</Text>
              <Text style={[styles.depositValue, { color: theme.primary }]}>$40.00</Text>
            </View>
            <Text style={[styles.depositNote, { color: theme.textSecondary }]}>Remaining balance to be paid on arrival.</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.bg, borderColor: theme.cardBorder }]}>
        <TouchableOpacity
          style={[styles.confirmBtn, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('MyBookings')}
        >
          <Text style={styles.confirmBtnText}>Confirm Booking</Text>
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
    padding: 16,
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', marginRight: 40 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 100 },
  calendarCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    borderWidth: 1,
  },
  calendarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  calNav: { width: 32, height: 32, justifyContent: 'center', alignItems: 'center' },
  monthTitle: { fontSize: 16, fontWeight: '700' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 8 },
  dayLabel: { fontSize: 12, fontWeight: '600' },
  datesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  dateCell: {
    width: '13%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  dateStart: { borderTopLeftRadius: 8, borderBottomLeftRadius: 8 },
  dateEnd: { borderTopRightRadius: 8, borderBottomRightRadius: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 16 },
  timeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 32 },
  timeBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  timeDisabled: { opacity: 0.5 },
  summaryCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 14, fontWeight: '500' },
  summaryDivider: { borderTopWidth: 1, marginVertical: 12 },
  summaryTotalLabel: { fontSize: 16, fontWeight: '700' },
  summaryTotalValue: { fontSize: 16, fontWeight: '700' },
  depositBox: {
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
  },
  depositLabel: { fontSize: 12, fontWeight: '600' },
  depositValue: { fontSize: 14, fontWeight: '700' },
  depositNote: { fontSize: 10, marginTop: 4 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: 1,
  },
  confirmBtn: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
