# Wordify

Wordify, İngilizce kelimeleri anlamları, örnek cümleleri, fonetik bilgileri, US/UK sesli okuma ve yapay zeka destekli hikaye/şarkı içerikleriyle öğrenmeyi kolaylaştıran bir React + Vite web uygulamasıdır.

## Canlı Bağlantı
- **Yayındaki Uygulama:** [https://wordify-kvv3.netlify.app](https://wordify-kvv3.netlify.app)

## Ekran Görüntüleri
![Yeni Kelimeler Ekle](screenshots/yeni-kelimeler-ekle.png.png)
![Ekli Kelimeler](screenshots/ekli-kelimeler.png.png)
![Otomatik Hikaye](screenshots/otomatik-hikaye.png.png)
![Hikaye Çeviri](screenshots/hikaye-ceviri.png.png)
![Ekli Hikaye](screenshots/ekli-hikaye.png.png)
![Ekli Müzik](screenshots/ekli-muzik.png.png)

## Özellikler
- **Hazır Kelime Klasörleri (`src/data/presetFolders.js`):** Farklı seviye ve temalarda hazır kelime setleri ile hızlı başlangıç.
- **Özel Kelime Grupları:** Yeni kelime grupları oluşturma, düzenleme ve `localStorage` (`src/services/storageService.js`) üzerinden tarayıcıda kalıcı olarak saklama.
- **Sesli Okuma (`src/services/speechService.js`):** Web Speech API ve doğal İngilizce ses seçimiyle kelime ve metin telaffuzu.
- **Yapay Zeka Destekli İçerik (`src/services/aiService.js`):** Gemini (`gemini-3.5-flash-lite`) modeli aracılığıyla kelime detayları, hikaye bölümleri ve şarkı önerileri üretme.
- **Modüler Bileşenler:** `WordCard.jsx`, `StoryView.jsx`, `SongSuggestions.jsx`, `CreateGroupModal.jsx` ve `EditGroupModal.jsx`.

## Kullanılan Teknolojiler
- **Arayüz ve Derleme:** React, Vite, JavaScript (ES Modules), Tailwind CSS
- **Yapay Zeka:** Google Gemini API (`gemini-3.5-flash-lite`)
- **Tarayıcı API'leri:** Web Speech API (`speechSynthesis`), `localStorage`
- **Sürüm Kontrolü ve Yayın:** Git, GitHub, Netlify

## Yapay Zekanın Kullanımı
- **Uygulama İçi Özelliklerde:** `src/services/aiService.js` üzerinden Gemini API'ye yapılandırılmış JSON istemleri gönderilerek seçilen seviye ve konuya uygun kelime kartı içerikleri, hikaye bölümleri ve şarkı önerileri üretilir.
- **Geliştirme ve Hata Ayıklama Sürecinde:** Bileşen yapısının kurgulanmasında, ses motoru (`speechService.js`) ve `localStorage` (`storageService.js`) davranışlarının test edilmesinde, tarayıcı/eklenti kaynaklı konsol mesajlarının ayırt edilmesinde ve Git push koruması (`GH013`) sonrası geçmişin temizlenmesinde yapay zeka desteğinden yararlanıldı.

## Kurulum ve Çalıştırma

1. **Depoyu klonla ve dizine gir:**
   ```bash
   git clone [https://github.com/kaixintoy8/wordify.git](https://github.com/kaixintoy8/wordify.git)
   cd wordify
   ```

2. **Bağımlılıkları yükle:**
   ```bash
   npm install
   ```

3. **Ortam değişkenini tanımla:**
   Proje kök dizininde `.env` dosyası oluştur ve Gemini API anahtarını ekle:
   ```env
   GEMINI_API_KEY=senin_api_anahtarin
   ```
   *(Not: `.env` dosyası `.gitignore` içinde tanımlıdır ve Git'e gönderilmez.)*

4. **Geliştirme sunucusunu başlat:**
   ```bash
   npm run dev
   ```

5. **Üretim derlemesi al:**
   ```bash
   npm run build
   ```

## Notlar
- Özel gruplar kullanıcı girişi veya harici veritabanı kullanılmadan tarayıcıdaki `localStorage` alanında saklanır; normal ve gizli pencere oturumları izole çalışır.
