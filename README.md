# Sağlık Takip Uygulaması

Gebelik ve diyabet yönetimi için geliştirilmiş mobil sağlık takip uygulaması. React Native ve Expo ile oluşturulmuştur.

---

## 📋 Projenin Kısa Açıklaması

Bu uygulama, gebe ve diyabet hastalarının günlük sağlık verilerini takip etmelerine yardımcı olur. Kan şekeri ölçümleri, fiziksel aktiviteler, beslenme kayıtları ve egzersiz takibi gibi modüller içerir. Ayrıca sıkça sorulan sorular, bildirim ayarları, anket ve acil durumda WhatsApp ile iletişim gibi destekleyici özellikler sunar.

---

## 🛠 Kullanılan Teknolojiler

- **React Native** 0.74.5
- **Expo** ~51.0.0
- **React** 18.2.0
- **React Navigation** 6.x (Native Stack)
- **React Context** (global state yönetimi)

---

## 📂 Yerelde Nasıl Çalıştıracağım?

### Gereksinimler

- **Node.js** v18 veya üzeri
- **npm** veya **yarn**
- **Expo Go** (telefonda test için – [Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Kurulum ve Çalıştırma Adımları

1. **Projeyi klonlayın veya indirin:**
   ```bash
   git clone <repo-url>
   cd HAFTA2
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Uygulamayı başlatın:**
   ```bash
   npx expo start
   ```

4. **Cihazda çalıştırın:**
   - Telefonda **Expo Go** uygulamasını açın
   - Terminalde çıkan **QR kodu** tarayın
   - Alternatif: `a` tuşu ile Android emülatörde, `i` tuşu ile iOS simülatörde açın

### Cache Temizleyerek Başlatma

Eski sürüm açılıyorsa:
```bash
npx expo start --clear
```

---

## 📱 Uygulama Özellikleri

| Modül | Açıklama |
|-------|----------|
| **Anasayfa** | Hoş geldin mesajı, navigasyon kartları, tema desteği |
| **Formlar** | Kan şekeri, fiziksel aktivite, beslenme formlarına geçiş |
| **Kan Şekeri İzleme** | Kayıt ekleme, listeleme, düşük şeker uyarısı (<70 mg/dl) |
| **Fiziksel Aktivite** | Aktivite ekleme/silme (yürüyüş, koşu, bisiklet vb.) |
| **Beslenme** | Gebelik haftası, öğün seçimi, besin ekleme, kalori takibi |
| **Günlük Hedefler** | Kan şekeri hedefleri, beslenme ve egzersiz önerileri |
| **Eğitimler** | Egzersiz kategorileri ve detaylı açıklamalar |
| **SSS** | Sıkça sorulan sorular (accordion) |
| **Bildirimler** | Geçmiş bildirimler, hatırlatma ayarları |
| **Anket** | Örnek anket ve gönderme |
| **WhatsApp Acil** | Acil durumda hızlı iletişim butonu |
| **Ayarlar** | Tema seçimi (Teal, Koyu, Okyanus, Gün Batımı), hesap yönetimi |
| **Giriş** | Ad soyad ile basit giriş ekranı |

---

## 📦 APK / IPA Dosyaları

- **APK dosyası** bu repoda `SaglikTakip.apk` adıyla proje kök klasöründe yer almaktadır.
- APK’yı indirip Android cihazınıza direkt yükleyebilirsiniz (Expo Go gerekmez).

---

## 📹 Ekran Kaydı (Video)

- Uygulama çalışırken çekilmiş **kısa ekran kaydı** (maks. 1 dk) proje klasöründe bulunmaktadır.
- Bu video, uygulamanın akışını ve arayüzünü gösterir.
- İsteğe bağlı: YouTube'a yüklenip link buraya eklenebilir.

---

## 🤖 AI Agent / Değerlendirici İçin Test Rehberi

Uygulamayı incelemek için aşağıdaki seçenekler kullanılabilir:

### 1. APK ile Test
- Repoda bulunan `SaglikTakip.apk` dosyasını indirin.
- Android cihaza veya emülatöre yükleyin.
- Uygulamayı açıp modülleri sırayla gezin.

### 2. Ekran Kaydı ile İnceleme
- Proje klasöründeki ekran kaydı videosunu izleyin.
- Uygulamanın akışı ve ekranlar bu videoda gösterilmektedir.

### 3. Kaynak Kod İncelemesi
- `src/screens/` – Ekran bileşenleri
- `src/components/` – Ortak bileşenler
- `src/context/AppContext.js` – State yönetimi
- `src/navigation/AppNavigator.js` – Navigasyon yapısı

### 4. Yerel Çalıştırma
- `npm install` → `npx expo start`
- Expo Go ile QR kodu tarayarak veya emülatör ile test edin.

---

## 📁 Proje Yapısı

```
HAFTA2/
├── App.js
├── package.json
├── eas.json
├── SaglikTakip.apk          # APK dosyası
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── NavCard.js
│   │   ├── EmptyState.js
│   │   └── LoadingOverlay.js
│   ├── constants/
│   │   ├── theme.js
│   │   └── mockData.js
│   ├── context/
│   │   └── AppContext.js
│   ├── navigation/
│   │   └── AppNavigator.js
│   └── screens/
│       ├── HomeScreen.js
│       ├── FormsScreen.js
│       ├── BloodSugarScreen.js
│       ├── PhysicalActivityScreen.js
│       ├── NutritionFormScreen.js
│       ├── FoodAddScreen.js
│       ├── DailyGoalsScreen.js
│       ├── ContentListScreen.js
│       ├── EducationScreen.js
│       ├── ExerciseDetailScreen.js
│       ├── SSScreen.js
│       ├── NotificationsScreen.js
│       ├── SurveyScreen.js
│       ├── WhatsAppEmergencyScreen.js
│       ├── SettingsScreen.js
│       └── LoginScreen.js
└── assets/
```

---

## 📝 Proje Notu (Opsiyonel)

### Hedef Kullanıcı Kitlesi
Gebelik döneminde olan veya diyabet takibi yapan bireyler; sağlık verilerini düzenli kaydetmek isteyen kullanıcılar.

### Çözmek İstenen Problem
Kan şekeri, aktivite ve beslenme verilerinin tek bir uygulamada toplanması; bilgilendirici içerik ve acil durumda hızlı iletişim imkânı sunulması.

### Panodan Alınan İlham
Tasarımda sağlık temalı, sade ve güven veren bir görünüm hedeflendi. Kart tabanlı navigasyon, açık renk paleti ve okunabilir tipografi panodaki yönlendirmelerle uyumlu şekilde kullanıldı.

---

## 📄 Lisans

Bu proje eğitim amacıyla geliştirilmiştir.
