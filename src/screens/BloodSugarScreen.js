import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
  TextInput,
} from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

const LOW_SUGAR_WARNING = `Lütfen 4-5 kesme şeker veya 150-200 ml meyve suyu alınız. Ardından ek bir ara öğün alınız. 15 dakika sonra kan şekerine bakınız. Normal sınırlara dönene kadar tekrarlayınız ve diyabet eğitimcinizden danışmanlık alınız.`;

export default function BloodSugarScreen({ navigation }) {
  const { bloodSugarRecords, deleteBloodSugar, addBloodSugar } = useApp();
  const getInitialDate = () => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
  };
  const [selectedDate, setSelectedDate] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [warningRecord, setWarningRecord] = useState(null);
  const [newRecord, setNewRecord] = useState({
    meal: 'Sabah',
    fastingStatus: 'Açlık',
    date: '05-03-2023',
    time: new Date().toTimeString().slice(0, 8),
    value: '',
    insulinDose: '',
  });

  const handleDelete = (id) => {
    Alert.alert('Sil', 'Bu kaydı silmek istediğinize emin misiniz?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => deleteBloodSugar(id) },
    ]);
  };

  const getTodayDate = () => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
  };

  const handleAdd = () => {
    if (!newRecord.value || isNaN(parseFloat(newRecord.value))) {
      Alert.alert('Hata', 'Lütfen geçerli bir kan şekeri değeri girin.');
      return;
    }
    const value = parseFloat(newRecord.value);
    const today = getTodayDate();
    addBloodSugar({
      ...newRecord,
      value,
      meal: newRecord.meal,
      fastingStatus: newRecord.fastingStatus,
      date: today,
      time: new Date().toTimeString().slice(0, 8),
    });
    setShowAddModal(false);
    setNewRecord({
      meal: 'Sabah',
      fastingStatus: 'Açlık',
      date: getTodayDate(),
      time: new Date().toTimeString().slice(0, 8),
      value: '',
      insulinDose: '',
    });
    setSelectedDate(today);
    if (value < 70) {
      setWarningRecord({ value });
    }
  };

  const showAll = selectedDate === 'all';
  const filteredRecords = showAll
    ? bloodSugarRecords
    : bloodSugarRecords.filter((r) => r.date === selectedDate);

  return (
    <View style={styles.container}>
      <Header
        title="Kan Şekeri İzlemlerim"
        onBack={() => navigation.goBack()}
        rightComponent={
          <TouchableOpacity style={styles.addBtn} onPress={() => setShowAddModal(true)}>
            <Text style={styles.addBtnText}>Ekle</Text>
          </TouchableOpacity>
        }
      />
      <View style={styles.dateBar}>
        <Text style={styles.dateText}>{showAll ? 'Tüm Kayıtlar' : selectedDate}</Text>
        <View style={styles.dateActions}>
          <TouchableOpacity
            style={[styles.dateBtn, showAll && styles.dateBtnActive]}
            onPress={() => setSelectedDate('all')}
          >
            <Text style={[styles.dateBtnText, showAll && styles.dateBtnTextActive]}>Tümü</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setSelectedDate(getInitialDate())}>
            <Text style={styles.calendarIcon}>📅</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {filteredRecords.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🩸</Text>
            <Text style={styles.emptyText}>Bu tarihte kayıt bulunmuyor.</Text>
          </View>
        ) : (
          filteredRecords.map((record) => (
            <View key={record.id} style={styles.card}>
              <View style={styles.cardContent}>
                <View style={styles.cardLeft}>
                  <Text style={styles.cardLabel}>Öğünü: {record.meal}</Text>
                  <Text style={styles.cardLabel}>Açlık Durumu: {record.fastingStatus}</Text>
                  <Text style={styles.cardLabel}>Tarih: {record.date}</Text>
                  <Text style={styles.cardLabel}>Saat: {record.time}</Text>
                  <Text style={[styles.cardLabel, styles.valueText]}>
                    Kan Şekeri Değeri: {record.value}
                  </Text>
                  <Text style={styles.cardLabel}>İnsülin Dozu: {record.insulinDose || '-'}</Text>
                </View>
                <View style={styles.cardRight}>
                  <Text style={styles.mealIcon}>🍽️</Text>
                  <TouchableOpacity onPress={() => record.value < 70 && setWarningRecord(record)}>
                    <Text style={styles.infoIcon}>ℹ️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDelete(record.id)}>
                    <Text style={styles.deleteIcon}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Add Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Yeni Kan Şekeri Kaydı</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Öğün</Text>
              <View style={styles.row}>
                {['Sabah', 'Öğle', 'Akşam'].map((m) => (
                  <TouchableOpacity
                    key={m}
                    style={[
                      styles.chip,
                      newRecord.meal === m && styles.chipActive,
                    ]}
                    onPress={() => setNewRecord({ ...newRecord, meal: m })}
                  >
                    <Text style={[styles.chipText, newRecord.meal === m && styles.chipTextActive]}>
                      {m}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Açlık Durumu</Text>
              <View style={styles.row}>
                {['Açlık', 'Tokluk'].map((f) => (
                  <TouchableOpacity
                    key={f}
                    style={[
                      styles.chip,
                      newRecord.fastingStatus === f && styles.chipActive,
                    ]}
                    onPress={() => setNewRecord({ ...newRecord, fastingStatus: f })}
                  >
                    <Text style={[styles.chipText, newRecord.fastingStatus === f && styles.chipTextActive]}>
                      {f}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Kan Şekeri Değeri (mg/dl)</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Değer girin"
                placeholderTextColor={COLORS.textLight}
                value={newRecord.value}
                onChangeText={(val) => setNewRecord({ ...newRecord, value: val })}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAddModal(false)}>
                <Text style={styles.cancelBtnText}>İptal</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleAdd}>
                <Text style={styles.saveBtnText}>Kaydet</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Low Sugar Warning */}
      <Modal visible={!!warningRecord} animationType="fade" transparent>
        <View style={styles.warningOverlay}>
          <View style={styles.warningBox}>
            <Text style={styles.warningTitle}>UYARI</Text>
            <Text style={styles.warningText}>{LOW_SUGAR_WARNING}</Text>
            <TouchableOpacity
              style={styles.okBtn}
              onPress={() => setWarningRecord(null)}
            >
              <Text style={styles.okBtnText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  dateBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    backgroundColor: COLORS.headerBg,
    paddingHorizontal: SPACING.lg,
  },
  dateText: { fontSize: FONTS.sizes.md, color: COLORS.headerText, fontWeight: '600' },
  dateActions: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  dateBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dateBtnActive: { backgroundColor: 'rgba(255,255,255,0.6)' },
  dateBtnText: { color: COLORS.headerText, fontSize: FONTS.sizes.sm },
  dateBtnTextActive: { color: COLORS.headerText, fontWeight: '600' },
  calendarIcon: { fontSize: 24 },
  addBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  addBtnText: { color: '#FFF', fontWeight: '600', fontSize: FONTS.sizes.sm },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl * 2 },
  empty: { alignItems: 'center', padding: SPACING.xl * 2 },
  emptyIcon: { fontSize: 48, marginBottom: SPACING.md },
  emptyText: { fontSize: FONTS.sizes.md, color: COLORS.textSecondary },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  cardContent: { flexDirection: 'row', justifyContent: 'space-between' },
  cardLeft: { flex: 1 },
  cardRight: { alignItems: 'flex-end', gap: SPACING.sm },
  cardLabel: { fontSize: FONTS.sizes.sm, color: COLORS.text, marginBottom: 4 },
  valueText: { fontWeight: '600' },
  mealIcon: { fontSize: 32 },
  infoIcon: { fontSize: 20 },
  deleteIcon: { fontSize: 20 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    marginBottom: SPACING.lg,
    color: COLORS.text,
  },
  inputGroup: { marginBottom: SPACING.md },
  label: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.background,
  },
  chipActive: { backgroundColor: COLORS.primary },
  chipText: { color: COLORS.text },
  chipTextActive: { color: '#FFF' },
  input: {
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.md,
    fontSize: FONTS.sizes.md,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.md,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
  },
  modalButtons: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.lg },
  cancelBtn: {
    flex: 1,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.background,
    alignItems: 'center',
  },
  cancelBtnText: { color: COLORS.text },
  saveBtn: {
    flex: 1,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
  },
  saveBtnText: { color: '#FFF', fontWeight: '600' },
  warningOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  warningBox: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    width: '100%',
    maxWidth: 400,
  },
  warningTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', marginBottom: SPACING.md },
  warningText: { fontSize: FONTS.sizes.sm, color: COLORS.text, lineHeight: 22, marginBottom: SPACING.lg },
  okBtn: {
    backgroundColor: COLORS.text,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'flex-end',
  },
  okBtnText: { color: '#FFF', fontWeight: '600' },
});
