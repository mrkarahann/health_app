import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';
import { MEAL_OPTIONS, PREGNANCY_WEEKS } from '../constants/mockData';

export default function NutritionFormScreen({ navigation }) {
  const { totalCalories } = useApp();
  const [pregnancyWeek, setPregnancyWeek] = useState('');
  const [meal, setMeal] = useState('Sabah');

  return (
    <View style={styles.container}>
      <Header title="Beslenme Ekleme Formu" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Beslenme Ekleme Formu</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Gebelik Haftasını Seçiniz:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekScroll}>
              {PREGNANCY_WEEKS.slice(0, 12).map((w) => (
                <TouchableOpacity
                  key={w}
                  style={[styles.weekChip, pregnancyWeek === w && styles.weekChipActive]}
                  onPress={() => setPregnancyWeek(w)}
                >
                  <Text style={[styles.weekChipText, pregnancyWeek === w && styles.weekChipTextActive]}>
                    {w}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Öğünü Seçiniz:</Text>
            <View style={styles.mealRow}>
              {MEAL_OPTIONS.map((m) => (
                <TouchableOpacity
                  key={m}
                  style={[styles.mealChip, meal === m && styles.mealChipActive]}
                  onPress={() => setMeal(m)}
                >
                  <Text style={[styles.mealChipText, meal === m && styles.mealChipTextActive]}>
                    {m}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <TouchableOpacity
            style={styles.goBtn}
            onPress={() => navigation.navigate('FoodAdd', { meal, pregnancyWeek })}
          >
            <Text style={styles.goBtnText}>Besin Seçimine Git</Text>
            <Text style={styles.goBtnIcon}>→</Text>
          </TouchableOpacity>
          <View style={styles.calorieSummary}>
            <Text style={styles.calorieLabel}>Besinlerden Alınan Toplam Kalori:</Text>
            <Text style={styles.calorieValue}>{totalCalories} cal</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl * 2 },
  section: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    marginBottom: SPACING.lg,
    color: COLORS.text,
  },
  inputGroup: { marginBottom: SPACING.lg },
  label: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm },
  weekScroll: { flexDirection: 'row', marginBottom: SPACING.sm },
  weekChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.background,
    marginRight: SPACING.sm,
  },
  weekChipActive: { backgroundColor: COLORS.primary },
  weekChipText: { color: COLORS.text, fontSize: FONTS.sizes.sm },
  weekChipTextActive: { color: '#FFF' },
  mealRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  mealChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.background,
  },
  mealChipActive: { backgroundColor: COLORS.primary },
  mealChipText: { color: COLORS.text },
  mealChipTextActive: { color: '#FFF' },
  goBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.secondary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  goBtnText: { color: COLORS.text, fontWeight: '600', fontSize: FONTS.sizes.md },
  goBtnIcon: { fontSize: 18, color: COLORS.text },
  calorieSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
  },
  calorieLabel: { fontSize: FONTS.sizes.md, color: COLORS.text },
  calorieValue: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.primary },
});
