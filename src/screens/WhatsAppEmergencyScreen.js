import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { SPACING, FONTS } from '../constants/theme';

const EMERGENCY_PHONE = '+905434153677';

export default function WhatsAppEmergencyScreen({ navigation }) {
  const { theme } = useApp();

  const handleCall = () => {
    Linking.openURL(`https://wa.me/905434153677`);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header title="WhatsApp Acil" onBack={() => navigation.goBack()} theme={theme} />
      <View style={styles.content}>
        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <Text style={styles.icon}>📱</Text>
          <Text style={[styles.title, { color: theme.text }]}>Acil Durum İletişimi</Text>
          <Text style={[styles.desc, { color: theme.textSecondary }]}>
            Acil bir durumda aşağıdaki butona tıklayarak WhatsApp üzerinden hemen iletişime geçebilirsiniz.
          </Text>
          <Text style={[styles.phone, { color: theme.primary }]}>{EMERGENCY_PHONE}</Text>
          <TouchableOpacity
            style={[styles.whatsappBtn, { backgroundColor: '#25D366' }]}
            onPress={handleCall}
            activeOpacity={0.8}
          >
            <Text style={styles.whatsappBtnText}>WhatsApp ile Ara</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: SPACING.lg, justifyContent: 'center' },
  card: {
    borderRadius: 16,
    padding: SPACING.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  icon: { fontSize: 64, marginBottom: SPACING.md },
  title: { fontSize: FONTS.sizes.xl, fontWeight: '700', marginBottom: SPACING.sm },
  desc: {
    fontSize: FONTS.sizes.md,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },
  phone: { fontSize: FONTS.sizes.lg, fontWeight: '600', marginBottom: SPACING.lg },
  whatsappBtn: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  whatsappBtnText: { color: '#FFF', fontWeight: '600', fontSize: FONTS.sizes.md },
});
