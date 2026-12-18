# Staj ve İş İlanı Panosu

**Geliştirici:** Tunahan Akgül
**Canlı site:** https://ThunaQ.github.io/webtek-ilan-panosu/

## Yapılan Adımlar

- **Adım 0:** `webtek-ilan-panosu` deposu açıldı, ilk `index.html` yüklendi ve GitHub Pages etkinleştirildi.
- **Adım 1:** Sayfa iskeleti `header`, `nav`, `main`, `section` ve `footer` anlamsal etiketleriyle kuruldu.
- **Adım 2:** HTML5 doğrulamalı (`required`, `type="email"`, `type="url"`, `pattern`) başvuru formu ve sayfa yenilenmesini önleyen `form.js` eklendi.
- **Adım 3:** `stil.css` içinde `:root` değişkenleri tanımlandı ve ana renk `--ton: 59` değerinden `hsl()` ile üretildi.
- **Adım 4:** Mobile-first yaklaşımla 375 px'te tek, 768 px ve 1100 px üstünde çok sütunlu CSS Grid düzeni hazırlandı.
- **Adım 5:** `ilanlar.json` dosyasına 9 ve 10 numaralı iki hayali ilan eklendi; `app.js` içindeki hata kontrolü ve `await yanit.json()` kısımları tamamlandı.
- **Adım 6:** Alan (`#alan`) ve arama (`#arama`) denetimleri birbirleriyle birlikte ve Türkçe büyük/küçük harf duyarsız çalışacak şekilde bağlandı.
- **Adım 7:** Kartlara ekle/çıkar düğmeleri konuldu, `basvuracaklarim` dizisi `localStorage` ile kalıcı hâle getirildi ve sayaç `#liste-sayisi` eklendi.
- **Adım 8:** `fetch` mantığı `veri.js` ES modülüne taşındı ve `app.js` dosyası `type="module"` ile yüklendi.

## Yapay Zekâ Kullanımı

Bu ödevde Gemini'den adım planlaması, CSS/JS sözdizimi kontrolleri, Türkçe arama normalizasyonu (`toLocaleLowerCase("tr-TR")`) ve bozuk `localStorage` verisi için `try...catch` yapısı konusunda yardım aldım; adımları sırayla uygulayıp Deneyin kutularını DevTools'ta kendim test ettim.