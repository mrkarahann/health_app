import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

export default function FoodAddScreen({ navigation, route }) {
  const { foods, addNutritionEntry, totalCalories } = useApp();
  const { meal = 'Sabah', pregnancyWeek } = route?.params || {};
  const [selectedFood, setSelectedFood] = useState(foods[0] || null);
  const [amount, setAmount] = useState('');

  const handleSave = () => {
    if (!selectedFood) {
      Alert.alert('Hata', 'Lütfen bir besin seçin.');
      return;
    }
    const qty = parseFloat(amount) || 0;
    if (qty <= 0) {
      Alert.alert('Hata', 'Lütfen geçerli bir miktar girin.');
      return;
    }
    const unitFactor = selectedFood.unit.includes('Cc') ? 300 : 100;
    const caloriesPerUnit = selectedFood.calories / (selectedFood.unit.includes('Cc') ? 300 : 100);
    const totalCal = Math.round(caloriesPerUnit * qty * 100) / 100;
    addNutritionEntry(
      {
        foodName: selectedFood.name,
        amount: qty,
        unit: selectedFood.measureUnit,
        meal,
        pregnancyWeek,
      },
      totalCal
    );
    Alert.alert('Başarılı', 'Besin listeye eklendi.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.container}>
      <Header title="Besin Ekleme" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.label}>Besin Seçin</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.foodScroll}>
            {foods.map((food) => (
              <TouchableOpacity
                key={food.id}
                style={[
                  styles.foodChip,
                  selectedFood?.id === food.id && styles.foodChipActive,
                ]}
                onPress={() => setSelectedFood(food)}
              >
                <Text
                  style={[
                    styles.foodChipText,
                    selectedFood?.id === food.id && styles.foodChipTextActive,
                  ]}
                >
                  {food.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {selectedFood && (
            <>
              <View style={styles.detailBox}>
                <Text style={styles.detailRow}>Besin Adı: {selectedFood.name}</Text>
                <Text style={styles.detailRow}>
                  Kalorisi: {selectedFood.calories} cal / {selectedFood.unit}
                </Text>
                <Text style={styles.detailRow}>Ölçüm Birimi: {selectedFood.measureUnit}</Text>
                <Text style={styles.detailRow}>Ölçüm Açıklaması: {selectedFood.measureDesc}</Text>
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Besin miktarını giriniz ({selectedFood.measureUnit})
                </Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Örn: 300"
                  placeholderTextColor={COLORS.textLight}
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                />
              </View>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Listeye Kaydet</Text>
              </TouchableOpacity>
            </>
          )}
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
  },
  label: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.sm },
  foodScroll: { flexDirection: 'row', marginBottom: SPACING.lg },
  foodChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.background,
    marginRight: SPACING.sm,
  },
  foodChipActive: { backgroundColor: COLORS.primary },
  foodChipText: { color: COLORS.text },
  foodChipTextActive: { color: '#FFF' },
  detailBox: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  detailRow: { fontSize: FONTS.sizes.sm, color: COLORS.text, marginBottom: 4 },
  inputGroup: { marginBottom: SPACING.lg },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.md,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
  },
  saveBtn: {
    backgroundColor: COLORS.accent,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
  },
  saveBtnText: { color: '#FFF', fontWeight: '600', fontSize: FONTS.sizes.md },
});
