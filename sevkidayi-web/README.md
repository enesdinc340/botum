# Şevki Dayı'nın Yeri — Web Sitesi

Meşhur Çarşamba Köftecisi için tek sayfalık, hızlı, mobil öncelikli web sitesi.
Derleme gerektirmez: düz HTML + CSS + JavaScript.

## Önizleme

`index.html` dosyasını tarayıcıda açmanız yeterli. Yerel sunucu ile:

```bash
cd sevkidayi-web
python3 -m http.server 8080   # → http://localhost:8080
```

## Yayına alma

Klasörün **içeriğini** (index.html, css/, js/, img/, site.webmanifest) alan adının kök dizinine yükleyin.
Netlify, Vercel, Cloudflare Pages, GitHub Pages ya da mevcut hosting (cPanel / FTP) olur.

## Güncellenecek bilgiler

### 1. Telefon, WhatsApp, sosyal medya: `js/main.js` dosyasının en üstü

```js
const SITE = {
  phone: "+90 362 ___ __ __",   // doldurulunca tüm "Ara" düğmeleri doğrudan arar
  whatsapp: "90532_______",     // doldurulunca sipariş notunda "WhatsApp ile Gönder" açılır
  instagram: "https://instagram.com/...",
  facebook: "",
  ...
};
```

Telefon boşken "Ara" düğmeleri Google işletme profiline gider; orada tek dokunuşla aranabiliyor.
Numara girildiğinde `index.html` içindeki JSON-LD bloğuna da `"telephone": "+90..."` eklenmesi önerilir (Google aramaları için).

### 2. Menü ve fiyatlar: `js/menu-data.js`

Her ürün `{ n: "Ad", p: fiyat }` biçiminde yazılır. Çok boyutlu ürünlerde (pide, çorba, dürüm) `p: [normal, 1.5, duble]` kullanılır.
`star: true` eklenen ürüne "Usta önerir" etiketi gelir. Ekmek Ölçüsü aracındaki fiyatlar da buradan otomatik okunur.

> Fiyatlar mevcut sitedeki (sevkidayininyeri.com/menumuz) menüden alındı. Yayından önce güncelliğini kontrol edin.

## Özellikler

- **Hero:** Logolu giriş, odun ateşi kıvılcım animasyonu, Türkiye saatine göre canlı "şu an … vakti" mesajı
- **Hikâyemiz:** 1974'teki el arabasından altı oğula uzanan aile hikâyesi, arşiv fotoğrafları, zaman çizelgesi
- **Ocağımız:** Izgara, odun fırını ve çorba kazanı
- **Ekmek Ölçüsü:** "Yarım çeyrek ne demek?" Etkileşimli ekmek görseli; seçilen ölçüde 6 ızgaranın fiyatını gösterir
- **Menü:** 11 kategori, 150'yi aşkın ürün. Türkçe karakter duyarsız arama ("kofte" yazınca "köfte" de bulunur), yapışkan kategori çubuğu
- **Sipariş Notum:** Ürünlere dokunarak liste ve toplam tutar; numara girilince WhatsApp'a hazır mesaj gönderir
- **Bize Ulaşın:** Adres, 7/24 bilgisi, olanaklar; Google / Apple / Yandex yol tarifi; tıklayınca yüklenen harita (sayfayı yavaşlatmaz)
- Mobilde alt eylem çubuğu (Menü / Ara / Yol Tarifi)
- SEO: Restaurant JSON-LD, Open Graph görseli, manifest, favicon
- Erişilebilirlik: klavye ile gezinme, ekran okuyucu etiketleri, `prefers-reduced-motion` desteği
- Yazdırma: Sayfa yazdırılınca yalnızca menü çıkar
