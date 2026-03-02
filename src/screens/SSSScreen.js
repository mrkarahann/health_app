import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

const FAQ_ITEMS = [
  { q: 'Günde kaç kez kan şekeri ölçmeliyim?', a: 'Doktorunuzun önerisine göre genellikle günde 4-7 kez ölçüm yapılması önerilir: açlık, yemeklerden 1-2 saat sonra ve gerektiğinde gece.' },
  { q: 'Egzersiz öncesi ne yemem gerekir?', a: 'Hafif bir atıştırmalık (meyve, bisküvi) egzersizden 30-60 dakika önce alınabilir. Kan şekeriniz 100 mg/dl\'nin altındaysa egzersize başlamadan önce mutlaka bir şeyler yiyin.' },
  { q: 'İnsülin dozunu nasıl ayarlayacağım?', a: 'İnsülin dozunu asla kendi başınıza değiştirmeyin. Mutlaka doktorunuz veya diyabet eğitimcisi ile görüşün.' },
  { q: 'Hangi egzersizler gebelikte güvenli?', a: 'Yürüyüş, yüzme, hamile yogası gibi hafif-orta tempolu aktiviteler önerilir. Temas sporları ve yüksek yoğunluklu egzersizlerden kaçının.' },
  { q: 'Düşük kan şekeri belirtileri nelerdir?', a: 'Titreme, terleme, ani açlık, baş dönmesi, bulanık görme ve konsantrasyon güçlüğü. Şüpheniz varsa hemen ölçüm yapın.' },
];

export default function SSScreen({ navigation }) {
  const { theme } = useApp();
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header title="Sıkça Sorulan Sorular" onBack={() => navigation.goBack()} theme={theme} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.intro, { color: theme.textSecondary }]}>
          Merak ettiğiniz soruların yanıtları aşağıdadır.
        </Text>
        {FAQ_ITEMS.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.cardBorder }]}
            onPress={() => setExpandedIndex(expandedIndex === index ? null : index)}
            activeOpacity={0.8}
          >
            <View style={styles.questionRow}>
              <Text style={[styles.question, { color: theme.text }]}>{item.q}</Text>
              <Text style={[styles.chevron, { color: theme.primary }]}>
                {expandedIndex === index ? '▲' : '▼'}
              </Text>
            </View>
            {expandedIndex === index && (
              <Text style={[styles.answer, { color: theme.textSecondary }]}>{item.a}</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.lg },
  intro: { fontSize: FONTS.sizes.sm, marginBottom: SPACING.lg },
  card: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  questionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  question: { flex: 1, fontSize: FONTS.sizes.md, fontWeight: '600' },
  chevron: { fontSize: 12, marginLeft: SPACING.sm },
  answer: { marginTop: SPACING.sm, fontSize: FONTS.sizes.sm, lineHeight: 22 },
});
