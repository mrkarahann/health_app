import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { COLORS, SPACING, FONTS } from '../constants/theme';

export default function DailyGoalsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header title="Günlük Hedefler" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Text style={styles.heroIcon}>🥤🥗🍅🥕</Text>
          <Text style={styles.heroTitle}>Günlük Hedefler</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gebelikte Hedeflenen kan şekeri değerleri</Text>
          <Text style={styles.paragraph}>
            Açlık: 95 mg/dl ve altı{'\n'}
            Yemekten 1 saat sonra: 140 mg/dl ve altı{'\n'}
            Yemekten 2 saat sonra: 120 mg/dl ve altı{'\n'}
            HbA1c: %6.0 ve altı
          </Text>
          <Text style={styles.paragraph}>
            Kan şekerinizi öğün öncesi ve 1-2 saat sonrası olacak şekilde günde en az 4 kez
            ölçmeniz önerilir. Kan şekeri 60 mg/dl'nin altına düşmemelidir.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>BESLENME</Text>
          <Text style={styles.paragraph}>
            Gebelikte ideal kilo artışı 12.5-18 kg arasında olmalıdır. Günlük önerilen kalori
            alımı yaklaşık 2200 kcal'dir. Dengeli beslenme, folik asit ve demir takviyesi
            önemlidir.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EGZERSİZ</Text>
          <Text style={styles.paragraph}>
            Haftada en az 3 gün, 20-30 dakika hafif-orta tempolu egzersiz yapılması önerilir.
            Yürüyüş, yüzme gibi aktiviteler uygundur. Egzersiz öncesi mutlaka doktorunuza
            danışınız.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AÇIKLAMA</Text>
          <Text style={[styles.paragraph, styles.highlight]}>
            Günlük 2.5-3 litre su tüketmeyi unutmayınız.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl * 3 },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
    padding: SPACING.xl,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  heroIcon: { fontSize: 40, marginBottom: SPACING.sm },
  heroTitle: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.text },
  section: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  paragraph: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    lineHeight: 24,
    marginBottom: SPACING.sm,
  },
  highlight: {
    fontWeight: '600',
    color: COLORS.primary,
  },
});
