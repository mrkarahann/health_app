import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

export default function LoginScreen({ navigation }) {
  const { theme, setUserName, setIsLoggedIn } = useApp();
  const [name, setName] = useState('Samet KARAHAN');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!name.trim()) return;
    setUserName(name.trim());
    setIsLoggedIn(true);
    navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.logo}>❤️</Text>
        <Text style={[styles.title, { color: theme.text }]}>Sağlık Takip</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Hesabınıza giriş yapın
        </Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.surface, borderColor: theme.cardBorder, color: theme.text }]}
          placeholder="Ad Soyad"
          placeholderTextColor={theme.textLight}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        <TextInput
          style={[styles.input, { backgroundColor: theme.surface, borderColor: theme.cardBorder, color: theme.text }]}
          placeholder="Şifre (opsiyonel)"
          placeholderTextColor={theme.textLight}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: theme.primary }]}
          onPress={handleLogin}
        >
          <Text style={styles.btnText}>Giriş Yap</Text>
        </TouchableOpacity>
        <Text style={[styles.hint, { color: theme.textLight }]}>
          Demo için ad soyad yeterlidir. Şifre opsiyoneldir.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', padding: SPACING.xl },
  logo: { fontSize: 64, textAlign: 'center', marginBottom: SPACING.md },
  title: { fontSize: FONTS.sizes.xxl, fontWeight: '700', textAlign: 'center', marginBottom: SPACING.xs },
  subtitle: { fontSize: FONTS.sizes.md, textAlign: 'center', marginBottom: SPACING.xl },
  input: {
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONTS.sizes.md,
    marginBottom: SPACING.md,
  },
  btn: {
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  btnText: { color: '#FFF', fontWeight: '600', fontSize: FONTS.sizes.md },
  hint: { fontSize: FONTS.sizes.xs, textAlign: 'center', marginTop: SPACING.md },
});
