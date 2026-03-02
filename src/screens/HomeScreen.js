import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NavCard from '../components/NavCard';
import { useApp } from '../context/AppContext';
import { SPACING, FONTS } from '../constants/theme';

export default function HomeScreen({ navigation }) {
  const { theme, userName } = useApp();

  const menuItems = [
    { icon: '📋', title: 'Formlar', screen: 'Forms' },
    { icon: '📚', title: 'Eğitimler', screen: 'Education' },
    { icon: '🥗', title: 'Günlük Hedefler', screen: 'DailyGoals' },
    { icon: '❓', title: 'SSS', screen: 'SSS' },
    { icon: '🔔', title: 'Bildirimler', screen: 'Notifications' },
    { icon: '📊', title: 'Anket', screen: 'Survey' },
    { icon: '📱', title: 'Whatsapp Acil', screen: 'WhatsAppEmergency' },
    { icon: '⚙️', title: 'Ayarlar', screen: 'Settings' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: theme.primary }]}>
        <View style={styles.headerContent}>
          <View style={[styles.avatar, { backgroundColor: theme.surface }]}>
            <Text style={styles.avatarText}>👋</Text>
          </View>
          <View style={styles.welcomeBlock}>
            <Text style={styles.welcomeLabel}>Hoş geldiniz</Text>
            <Text style={[styles.userName, { color: theme.headerText }]}>{userName}</Text>
            <Text style={styles.subtitle}>Sağlığınız bizim için önemli</Text>
          </View>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {menuItems.map((item, index) => (
          <View key={index} style={styles.cardWrapper}>
            <NavCard
              icon={item.icon}
              title={item.title}
              onPress={() => navigation.navigate(item.screen)}
              theme={theme}
            />
          </View>
        ))}
        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: SPACING.lg,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: SPACING.md,
  },
  headerContent: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 28 },
  welcomeBlock: { flex: 1 },
  welcomeLabel: { fontSize: FONTS.sizes.sm, color: 'rgba(255,255,255,0.9)' },
  userName: { fontSize: FONTS.sizes.xl, fontWeight: '700', marginTop: 2 },
  subtitle: { fontSize: FONTS.sizes.xs, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },
  cardWrapper: { width: '47%' },
  spacer: { height: SPACING.lg },
});
