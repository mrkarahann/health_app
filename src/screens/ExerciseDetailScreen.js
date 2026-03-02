import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { SPACING, FONTS } from '../constants/theme';

export default function ExerciseDetailScreen({ navigation, route }) {
  const { theme } = useApp();
  const { category, exercise } = route?.params || {};

  const getExerciseInstructions = () => {
    const instructions = {
      'Kol çevirme': 'Kollarınızı yavaşça öne-arkaya veya daire çizerek 10-15 kez çevirin. Her yön için 2 set.',
      'Bacak germe': 'Bir bacağınızı öne uzatın, diğerini kırın. 20-30 saniye bekleyin. Her bacak için 2 kez tekrarlayın.',
      'Sol kol egzersizi': 'Sol kolunuzu yavaşça yukarı kaldırın ve indirin. 10-12 tekrar, 2 set.',
      'Sağ kol egzersizi': 'Sağ kolunuzu yavaşça yukarı kaldırın ve indirin. 10-12 tekrar, 2 set.',
      'Diyafram nefesi': 'Burnunuzdan yavaşça nefes alın (4 sn), tutun (7 sn), ağızdan verin (8 sn). 5 kez tekrarlayın.',
    };
    return instructions[exercise] || 'Egzersize başlamak için rahat bir pozisyon alın. Doktorunuza danışarak uygun yoğunluğu belirleyin.';
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header title={exercise || 'Egzersiz'} onBack={() => navigation.goBack()} theme={theme} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <Text style={[styles.categoryBadge, { backgroundColor: theme.primary }]}>{category}</Text>
          <Text style={[styles.title, { color: theme.text }]}>{exercise}</Text>
          <Text style={[styles.instructions, { color: theme.textSecondary }]}>
            {getExerciseInstructions()}
          </Text>
          <View style={[styles.tipBox, { backgroundColor: theme.background }]}>
            <Text style={[styles.tipTitle, { color: theme.primary }]}>💡 İpucu</Text>
            <Text style={[styles.tipText, { color: theme.text }]}>
              Egzersize başlamadan önce mutlaka ısınma hareketleri yapın. Ağrı hissederseniz durun ve doktorunuza danışın.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.lg },
  card: {
    borderRadius: 12,
    padding: SPACING.lg,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    color: '#fff',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: FONTS.sizes.xs,
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  instructions: {
    fontSize: FONTS.sizes.md,
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },
  tipBox: {
    padding: SPACING.md,
    borderRadius: 8,
  },
  tipTitle: { fontSize: FONTS.sizes.sm, fontWeight: '600', marginBottom: 4 },
  tipText: { fontSize: FONTS.sizes.sm, lineHeight: 20 },
});
