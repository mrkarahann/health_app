import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { SPACING, FONTS, BORDER_RADIUS } from '../constants/theme';

const SURVEY_QUESTIONS = [
  { id: 'q1', text: 'Günlük egzersiz yapıyor musunuz?', options: ['Evet, düzenli', 'Bazen', 'Hayır'] },
  { id: 'q2', text: 'Kan şekeri ölçümlerinizi düzenli takip ediyor musunuz?', options: ['Evet', 'Kısmen', 'Hayır'] },
  { id: 'q3', text: 'Beslenme planınıza ne kadar uyuyorsunuz?', options: ['Tam uyuyorum', 'Kısmen', 'Zorlanıyorum'] },
];

export default function SurveyScreen({ navigation }) {
  const { theme } = useApp();
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qId, option) => {
    setAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < SURVEY_QUESTIONS.length) {
      Alert.alert('Eksik', 'Lütfen tüm soruları yanıtlayın.');
      return;
    }
    setSubmitted(true);
    Alert.alert('Teşekkürler', 'Anketiniz başarıyla gönderildi.');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header title="Anket" onBack={() => navigation.goBack()} theme={theme} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.intro, { color: theme.textSecondary }]}>
          Aşağıdaki soruları yanıtlayarak sağlık alışkanlıklarınız hakkında bize bilgi verin.
        </Text>
        {SURVEY_QUESTIONS.map((q) => (
          <View
            key={q.id}
            style={[styles.questionCard, { backgroundColor: theme.surface, borderColor: theme.cardBorder }]}
          >
            <Text style={[styles.questionText, { color: theme.text }]}>{q.text}</Text>
            {q.options.map((opt) => (
              <TouchableOpacity
                key={opt}
                style={[
                  styles.option,
                  { backgroundColor: answers[q.id] === opt ? theme.primary : theme.background },
                  answers[q.id] === opt && { borderColor: theme.primary },
                ]}
                onPress={() => handleSelect(q.id, opt)}
              >
                <Text
                  style={[
                    styles.optionText,
                    { color: answers[q.id] === opt ? '#FFF' : theme.text },
                  ]}
                >
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
        <TouchableOpacity
          style={[styles.submitBtn, { backgroundColor: theme.primary }]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitBtnText}>Gönder</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.lg },
  intro: { fontSize: FONTS.sizes.sm, marginBottom: SPACING.lg },
  questionCard: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  questionText: { fontSize: FONTS.sizes.md, fontWeight: '600', marginBottom: SPACING.md },
  option: {
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionText: { fontSize: FONTS.sizes.sm },
  submitBtn: {
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  submitBtnText: { color: '#FFF', fontWeight: '600', fontSize: FONTS.sizes.md },
});
