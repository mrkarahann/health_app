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
import EmptyState from '../components/EmptyState';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

export default function PhysicalActivityScreen({ navigation }) {
  const { activities, addActivity, deleteActivity } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newActivity, setNewActivity] = useState({
    type: 'yürüyüş',
    duration: '',
    status: 'Yapıldı',
  });

  const handleDelete = (id) => {
    Alert.alert('Sil', 'Bu aktiviteyi silmek istediğinize emin misiniz?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => deleteActivity(id) },
    ]);
  };

  const handleAdd = () => {
    if (!newActivity.duration || isNaN(parseInt(newActivity.duration, 10))) {
      Alert.alert('Hata', 'Lütfen geçerli bir süre (dakika) girin.');
      return;
    }
    const now = new Date();
    const dateStr = now.toLocaleDateString('tr-TR').replace(/\./g, '-');
    const timeStr = now.toLocaleTimeString('tr-TR', { hour12: false }).slice(0, 5);
    addActivity({
      type: newActivity.type,
      duration: parseInt(newActivity.duration, 10),
      status: newActivity.status,
      dateTime: `${dateStr} ${timeStr}`,
    });
    setShowAddModal(false);
    setNewActivity({ type: 'yürüyüş', duration: '', status: 'Yapıldı' });
  };

  const activityTypes = ['yürüyüş', 'koşu', 'bisiklet', 'yüzme', 'yoga'];

  return (
    <View style={styles.container}>
      <Header title="Fiziksel Aktivitelerim" onBack={() => navigation.goBack()} />
      <View style={styles.addSection}>
        <TouchableOpacity style={styles.addBtn} onPress={() => setShowAddModal(true)}>
          <Text style={styles.addBtnText}>Ekle</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {activities.length === 0 ? (
          <EmptyState message="Henüz aktivite eklenmedi. 'Ekle' butonuna tıklayarak başlayın." icon="🏃" />
        ) : (
          activities.map((activity, index) => (
            <View key={activity.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{index + 1}. Gün Aktivitesi</Text>
                <TouchableOpacity onPress={() => handleDelete(activity.id)}>
                  <Text style={styles.deleteIcon}>🗑️</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.cardRow}>Aktivite Türü: {activity.type}</Text>
              <Text style={styles.cardRow}>Aktivite Süresi: {activity.duration} dk</Text>
              <Text style={styles.cardRow}>Aktivite Durumu: {activity.status}</Text>
              <Text style={styles.cardRow}>Aktivite Tarih-saat: {activity.dateTime}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Yeni Aktivite Ekle</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Aktivite Türü</Text>
              <View style={styles.chipRow}>
                {activityTypes.map((t) => (
                  <TouchableOpacity
                    key={t}
                    style={[styles.chip, newActivity.type === t && styles.chipActive]}
                    onPress={() => setNewActivity({ ...newActivity, type: t })}
                  >
                    <Text style={[styles.chipText, newActivity.type === t && styles.chipTextActive]}>
                      {t}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Süre (dakika)</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Örn: 30"
                placeholderTextColor={COLORS.textLight}
                value={newActivity.duration}
                onChangeText={(val) => setNewActivity({ ...newActivity, duration: val })}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  addSection: { padding: SPACING.md, backgroundColor: COLORS.surface },
  addBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
  },
  addBtnText: { color: '#FFF', fontWeight: '600', fontSize: FONTS.sizes.md },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl * 2 },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.success,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.sm },
  cardTitle: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.text },
  deleteIcon: { fontSize: 20 },
  cardRow: { fontSize: FONTS.sizes.sm, color: COLORS.text, marginBottom: 4 },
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
  },
  modalTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    marginBottom: SPACING.lg,
    color: COLORS.text,
  },
  inputGroup: { marginBottom: SPACING.md },
  label: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.background,
  },
  chipActive: { backgroundColor: COLORS.primary },
  chipText: { color: COLORS.text },
  chipTextActive: { color: '#FFF' },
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
});
