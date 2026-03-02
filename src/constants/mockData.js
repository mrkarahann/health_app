// Mock veriler - uygulama geliştirme için
export const MOCK_USER = {
  name: 'Samet KARAHAN',
};

export const MOCK_EXERCISES = [
  { id: '1', name: 'SOL KOL Egzersizi', date: '16.11.2020', day: 'Pazartesi', completed: true },
  { id: '2', name: 'SAĞ KOL Egzersizi', date: '16.11.2020', day: 'Pazartesi', completed: true },
  { id: '3', name: 'KOLLARI ÖNE KALDIRIYORUZ Egzersizi', date: '16.11.2020', day: 'Pazartesi', completed: true },
  { id: '4', name: 'ISINMA HAREKETLERİ Egzersizi', date: '16.11.2020', day: 'Pazartesi', completed: true },
  { id: '5', name: 'NEFES EGZERSİZİ', date: '17.11.2020', day: 'Salı', completed: true },
];

export const MOCK_ACTIVITIES = [
  { id: '1', type: 'yürüyüş', duration: 30, status: 'Yapıldı', dateTime: '23-08-2022 08:25' },
  { id: '2', type: 'yürüyüş', duration: 20, status: 'Yapıldı', dateTime: '05-03-2023 14:17' },
  { id: '3', type: 'koşu', duration: 15, status: 'Yapıldı', dateTime: '10-03-2023 09:30' },
];

export const MOCK_BLOOD_SUGAR = [
  { id: '1', meal: 'Sabah', fastingStatus: 'Açlık', date: '05-03-2023', time: '16:58:00', value: 60, insulinDose: '' },
  { id: '2', meal: 'Öğle', fastingStatus: 'Tokluk', date: '05-03-2023', time: '14:30:00', value: 95, insulinDose: '5' },
  { id: '3', meal: 'Akşam', fastingStatus: 'Tokluk', date: '04-03-2023', time: '20:15:00', value: 110, insulinDose: '6' },
];

export const MOCK_FOODS = [
  { id: '1', name: 'Ayran', calories: 114, unit: '300 Cc', measureUnit: 'Cc', measureDesc: '1,5 su bardağı = 300 ml' },
  { id: '2', name: 'Süt', calories: 150, unit: '250 ml', measureUnit: 'ml', measureDesc: '1 su bardağı = 250 ml' },
  { id: '3', name: 'Elma', calories: 52, unit: '100 g', measureUnit: 'g', measureDesc: '1 orta boy = 150 g' },
  { id: '4', name: 'Yumurta', calories: 155, unit: '1 adet', measureUnit: 'adet', measureDesc: '1 adet = 50 g' },
  { id: '5', name: 'Ekmek', calories: 80, unit: '1 dilim', measureUnit: 'dilim', measureDesc: '1 dilim = 25 g' },
];

export const MEAL_OPTIONS = ['Sabah', 'Öğle', 'Akşam', 'Ara Öğün'];
export const PREGNANCY_WEEKS = Array.from({ length: 42 }, (_, i) => `${i + 1}. Hafta`);
