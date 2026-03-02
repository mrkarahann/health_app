import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { THEMES } from '../constants/theme';
import { SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

export default function SettingsScreen({ navigation }) {
  const { theme, themeKey, setThemeKey, userName, setIsLoggedIn } = useApp();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header title="Ayarlar" onBack={() => navigation.goBack()} theme={theme} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Tema</Text>
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.cardBorder }]}>
          {Object.entries(THEMES).map(([key, t], idx) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.themeRow,
                themeKey === key && { backgroundColor: theme.background },
                idx > 0 && styles.themeRowBorder,
                idx > 0 && { borderColor: theme.cardBorder },
              ]}
              onPress={() => setThemeKey(key)}
            >
              <View style={[styles.themeColor, { backgroundColor: t.primary }]} />
              <Text style={[styles.themeName, { color: theme.text }]}>{t.name}</Text>
              {themeKey === key && <Text style={[styles.check, { color: theme.primary }]}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text, marginTop: SPACING.xl }]}>
          Hesap
        </Text>
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.cardBorder }]}>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Kullanıcı adı</Text>
            <Text style={[styles.settingValue, { color: theme.textSecondary }]}>{userName}</Text>
          </View>
          <TouchableOpacity
            style={[styles.logoutBtn, { borderColor: theme.error }]}
            onPress={() => {
              setIsLoggedIn(false);
              navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
            }}
          >
            <Text style={[styles.logoutBtnText, { color: theme.error }]}>Çıkış Yap / Giriş Yap</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text, marginTop: SPACING.xl }]}>
          Uygulama
        </Text>
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.cardBorder }]}>
          <Text style={[styles.version, { color: theme.textSecondary }]}>Sağlık Takip v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.lg },
  sectionTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', marginBottom: SPACING.md },
  card: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    gap: SPACING.md,
  },
  themeRowBorder: { borderTopWidth: 1 },
  themeColor: { width: 24, height: 24, borderRadius: 12 },
  themeName: { flex: 1, fontSize: FONTS.sizes.md },
  check: { fontSize: 18, fontWeight: '700' },
  settingRow: { padding: SPACING.md, flexDirection: 'row', justifyContent: 'space-between' },
  settingLabel: { fontSize: FONTS.sizes.md },
  settingValue: { fontSize: FONTS.sizes.sm },
  logoutBtn: {
    margin: SPACING.md,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    alignItems: 'center',
  },
  logoutBtnText: { fontWeight: '600' },
  version: { padding: SPACING.md, fontSize: FONTS.sizes.sm, textAlign: 'center' },
});
