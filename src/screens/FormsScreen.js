import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import NavCard from '../components/NavCard';
import { COLORS, SPACING, FONTS } from '../constants/theme';

export default function FormsScreen({ navigation }) {
  const forms = [
    { icon: '🩸', title: 'Kan Şekeri İzlem', screen: 'BloodSugar' },
    { icon: '🏃', title: 'Fiziksel Aktivite', screen: 'PhysicalActivity' },
    { icon: '🥗', title: 'Beslenme Değerlendirme', screen: 'NutritionForm' },
  ];

  return (
    <View style={styles.container}>
      <Header
        title="Formlar"
        onBack={() => navigation.goBack()}
        showBack={true}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {forms.map((item, index) => (
          <View key={index} style={styles.cardWrapper}>
            <NavCard
              icon={item.icon}
              title={item.title}
              onPress={() => navigation.navigate(item.screen)}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },
  cardWrapper: {
    width: '47%',
  },
});
