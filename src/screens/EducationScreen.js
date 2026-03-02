import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

const EXERCISE_CATEGORIES = [
  { id: 'warmup', name: 'Isınma Hareketleri', icon: '🔥', exercises: ['Kol çevirme', 'Bacak germe', 'Boyun hareketleri'] },
  { id: 'arms', name: 'Kol Egzersizleri', icon: '💪', exercises: ['Sol kol egzersizi', 'Sağ kol egzersizi', 'Kolları öne kaldırma'] },
  { id: 'breathing', name: 'Nefes Egzersizleri', icon: '🌬️', exercises: ['Diyafram nefesi', '4-7-8 tekniği', 'Burundan nefes'] },
  { id: 'legs', name: 'Bacak Egzersizleri', icon: '🦵', exercises: ['Squat', 'Lunges', 'Bacak kaldırma'] },
];

export default function EducationScreen({ navigation }) {
  const { theme, completedExercises } = useApp();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleExercisePress = (category, exercise) => {
    navigation.navigate('ExerciseDetail', { category: category.name, exercise });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header title="Eğitimler" onBack={() => navigation.goBack()} theme={theme} />
      <View style={styles.content}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Egzersiz Kategorileri</Text>
        {EXERCISE_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryCard, { backgroundColor: theme.surface, borderColor: theme.cardBorder }]}
            onPress={() => setSelectedCategory(selectedCategory?.id === cat.id ? null : cat)}
            activeOpacity={0.8}
          >
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryIcon}>{cat.icon}</Text>
              <Text style={[styles.categoryName, { color: theme.text }]}>{cat.name}</Text>
              <Text style={[styles.chevron, { color: theme.primary }]}>
                {selectedCategory?.id === cat.id ? '▲' : '▼'}
              </Text>
            </View>
            {selectedCategory?.id === cat.id && (
              <View style={[styles.exerciseList, { borderTopColor: theme.cardBorder }]}>
                {cat.exercises.map((ex, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.exerciseItem}
                    onPress={() => handleExercisePress(cat, ex)}
                  >
                    <Text style={[styles.exerciseName, { color: theme.text }]}>{ex}</Text>
                    <Text style={[styles.arrow, { color: theme.primary }]}>→</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.md },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  categoryCard: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  categoryIcon: { fontSize: 24 },
  categoryName: { flex: 1, fontSize: FONTS.sizes.md, fontWeight: '600' },
  chevron: { fontSize: 12 },
  exerciseList: {
    borderTopWidth: 1,
    padding: SPACING.sm,
  },
  exerciseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
  },
  exerciseName: { fontSize: FONTS.sizes.sm },
  arrow: { fontSize: 16 },
});
