import React from 'react';
import { View, Text, ScrollView, Switch, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

export default function NotificationsScreen({ navigation }) {
  const { theme, notifications, notificationSettings, setNotificationSettings } = useApp();

  const toggleSetting = (key) => {
    setNotificationSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header title="Bildirimler" onBack={() => navigation.goBack()} theme={theme} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Geçmiş Bildirimler</Text>
        {notifications.map((n) => (
          <View
            key={n.id}
            style={[
              styles.notifCard,
              { backgroundColor: theme.surface, borderColor: theme.cardBorder, opacity: n.read ? 0.9 : 1 },
            ]}
          >
            <View style={styles.notifHeader}>
              <Text style={[styles.notifTitle, { color: theme.text }]}>{n.title}</Text>
              <View style={[styles.timeBadge, { backgroundColor: theme.background }]}>
                <Text style={[styles.timeText, { color: theme.textSecondary }]}>{n.time}</Text>
              </View>
            </View>
            <Text style={[styles.notifBody, { color: theme.textSecondary }]}>{n.body}</Text>
            {!n.read && <View style={[styles.unreadDot, { backgroundColor: theme.primary }]} />}
          </View>
        ))}

        <Text style={[styles.sectionTitle, { color: theme.text, marginTop: SPACING.xl }]}>
          Bildirim Seçenekleri
        </Text>
        <View style={[styles.settingsCard, { backgroundColor: theme.surface, borderColor: theme.cardBorder }]}>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Egzersiz hatırlatması</Text>
            <Switch
              value={notificationSettings.exerciseReminder}
              onValueChange={() => toggleSetting('exerciseReminder')}
              trackColor={{ false: theme.cardBorder, true: theme.primary }}
              thumbColor="#FFF"
            />
          </View>
          <View style={[styles.settingRow, styles.settingRowBorder, { borderColor: theme.cardBorder }]}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Kan şekeri ölçüm hatırlatması</Text>
            <Switch
              value={notificationSettings.bloodSugarReminder}
              onValueChange={() => toggleSetting('bloodSugarReminder')}
              trackColor={{ false: theme.cardBorder, true: theme.primary }}
              thumbColor="#FFF"
            />
          </View>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Beslenme ipuçları</Text>
            <Switch
              value={notificationSettings.nutritionTips}
              onValueChange={() => toggleSetting('nutritionTips')}
              trackColor={{ false: theme.cardBorder, true: theme.primary }}
              thumbColor="#FFF"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.lg },
  sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', marginBottom: SPACING.md },
  notifCard: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    position: 'relative',
  },
  notifHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  notifTitle: { fontSize: FONTS.sizes.md, fontWeight: '600', flex: 1 },
  timeBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: 6 },
  timeText: { fontSize: FONTS.sizes.xs },
  notifBody: { marginTop: SPACING.xs, fontSize: FONTS.sizes.sm, lineHeight: 20 },
  unreadDot: { position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: 4 },
  settingsCard: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SPACING.md },
  settingRowBorder: { borderTopWidth: 1 },
  settingLabel: { fontSize: FONTS.sizes.md },
});
