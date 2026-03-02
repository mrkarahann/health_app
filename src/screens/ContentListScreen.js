import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING, FONTS } from '../constants/theme';

export default function ContentListScreen({ navigation }) {
  const { completedExercises } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExercises = completedExercises.filter(
    (ex) =>
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.date.includes(searchQuery)
  );

  return (
    <View style={styles.container}>
      <Header title="İçerik Listesi" onBack={() => navigation.goBack()} />
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>Kontrol Panelim › İçerik Listesi</Text>
      </View>
      <View style={styles.searchSection}>
        <Text style={styles.searchLabel}>Ara:</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Arama..."
          placeholderTextColor={COLORS.textLight}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Tamamlanan Egzersizler</Text>
      </View>
      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Arama sonucu bulunamadı.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.checkIcon}>✓</Text>
            <View style={styles.cardContent}>
              <Text style={styles.dateText}>
                {item.date} {item.day}
              </Text>
              <Text style={styles.exerciseName}>{item.name}</Text>
              <Text style={styles.completedText}>Tamamlandı.</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  breadcrumb: {
    backgroundColor: '#F1F5F9',
    padding: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  breadcrumbText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    gap: SPACING.sm,
  },
  searchLabel: { fontSize: FONTS.sizes.md, color: COLORS.text },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: 8,
    padding: SPACING.sm,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
  },
  sectionHeader: { padding: SPACING.md, paddingBottom: SPACING.xs },
  sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.text },
  list: { padding: SPACING.md, paddingBottom: SPACING.xl * 2 },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    alignItems: 'center',
    gap: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  checkIcon: {
    fontSize: 24,
    color: COLORS.success,
    fontWeight: '700',
    width: 28,
    textAlign: 'center',
  },
  cardContent: { flex: 1 },
  dateText: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary, marginBottom: 2 },
  exerciseName: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text },
  completedText: { fontSize: FONTS.sizes.sm, color: COLORS.success, marginTop: 2 },
  empty: { padding: SPACING.xl, alignItems: 'center' },
  emptyText: { color: COLORS.textSecondary },
});
