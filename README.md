# Wordify

Wordify, İngilizce kelimeleri anlamları, örnek cümleleri, fonetik bilgileri, aksanlı sesli okuma ve yapay zeka destekli hikaye/şarkı içerikleriyle öğrenmeyi kolaylaştıran etkileşimli bir React + Vite web uygulamasıdır.

## Canlı Demo
* **Yayındaki Bağlantı:** [https://wordify-kvv3.netlify.app](https://wordify-kvv3.netlify.app)

## Öne Çıkan Özellikler
* **Hazır Kelime Klasörleri (`src/data/presetFolders.js`):** A1–C1 seviyelerinde yapılandırılmış hazır kelime grupları ile hızlı başlangıç.
* **Özel Kelime Grubu Oluşturma ve Düzenleme:** Yeni kelime listeleri oluşturma, düzenleme ve `localStorage` (`src/services/storageService.js`) üzerinden tarayıcıda kalıcı olarak saklama.
* **US / UK Aksanlı Sesli Okuma (`src/services/speechService.js`):** Web Speech API ve doğal İngilizce ses önceliklendirmesiyle kelime ve metin telaffuzu.
* **Yapay Zeka İçerik Üretimi (`src/services/aiService.js`):** Gemini (`gemini-2.5-flash`) modeli üzerinden yapılandırılmış JSON çıktısıyla kelime detayları, hikaye bölümleri ve şarkı önerileri oluşturma.
* **Modüler Arayüz Bileşenleri:** Kelime kartları (`WordCard.jsx`), hikaye görünümü (`StoryView.jsx`), şarkı önerileri (`SongSuggestions.jsx`) ve grup oluşturma/düzenleme modalları (`CreateGroupModal.jsx`, `EditGroupModal.jsx`).

## Kullanılan Teknolojiler
* **Frontend:** React, Vite, JavaScript (ES Modules), Tailwind CSS
* **Yapay Zeka:** Google Gemini API (`gemini-2.5-flash`)
* **Tarayıcı API'leri:** Web Speech API (`speechSynthesis`), `localStorage`
* **Kod Kalitesi & Yayın:** ESLint, Git / GitHub, Netlify

## Kurulum ve Çalıştırma

1. **Depoyu klonla ve klasöre gir:**
   ```bash
   git clone [https://github.com/kaixintoy8/wordify.git](https://github.com/kaixintoy8/wordify.git)
   cd wordify
   ```

2. **Bağımlılıkları yükle:**
   ```bash
   npm install
   ```

3. **Ortam değişkenini ayarla:**
   Proje kök dizininde `.env` dosyası oluştur ve Gemini API anahtarını tanımla:
   ```env
   VITE_GEMINI_API_KEY=senin_api_anahtarin
   ```
   *(Not: `.env` dosyası `.gitignore` içinde yer alır ve sürüm kontrolüne dahil edilmez.)*

4. **Geliştirme sunucusunu başlat:**
   ```bash
   npm run dev
   ```

5. **Üretim derlemesi al:**
   ```bash
   npm run build
   ```

## Proje Yapısı

```text
wordify/
├── src/
│   ├── components/
│   │   ├── CreateGroupModal.jsx
│   │   ├── EditGroupModal.jsx
│   │   ├── SongSuggestions.jsx
│   │   ├── StoryView.jsx
│   │   └── WordCard.jsx
│   ├── data/
│   │   └── presetFolders.js
│   ├── services/
│   │   ├── aiService.js
│   │   ├── speechService.js
│   │   └── storageService.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

## Notlar
* Özel oluşturulan kelime grupları kullanıcı girişi veya harici veritabanı olmadan tarayıcının `localStorage` alanında tutulur; gizli sekme/pencere oturumları normal tarayıcı profilinden izole çalışır.
