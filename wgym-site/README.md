# W-Gym Club Web Sitesi

Samsun, Çarşamba, Sarıcalı Mah., Gözükara Sok. adresindeki **W-Gym Club** için tek sayfalık, mobil uyumlu tanıtım sitesi.
Herhangi bir derleme gerektirmez: `index.html` dosyasını tarayıcıda açmanız yeterli.

## Dosyalar
- `index.html` – sayfa içeriği (metinler)
- `styles.css` – tasarım (renkler en üstteki `:root` bölümünde)
- `script.js` – **ayarlar** (en üstteki `CONFIG` bölümü) ve etkileşimler

## Yayına almadan önce doldurun (`script.js` → `CONFIG`)
| Alan | Örnek | Not |
|---|---|---|
| `phone` | `"0 (532) 123 45 67"` | Boşsa "Hemen Ara" Yandex Haritalar sayfasını açar |
| `whatsapp` | `"905321234567"` | Doldurulunca WhatsApp butonları ve iletişim formu çalışır |
| `instagram` | `"https://instagram.com/..."` | Boşsa ikon gizlenir |
| `hours` | Pazartesi–Cumartesi 08:00–23:00 | **Örnek değerdir, gerçek saatlerle değiştirin** |
| `plans[].price` | `"1.500"` | `null` ise "Bilgi Alın" yazar |

## Fotoğraflar
Şu an Unsplash'ten örnek spor salonu fotoğrafları kullanılıyor. Kendi salon fotoğraflarınızı `img/` klasörüne koyup
`styles.css` içindeki `--img-hero`, `--img-about-1`, `--img-about-2`, `--img-g1` … `--img-g4` değişkenlerini
`url("img/dosya.jpg")` şeklinde değiştirin.

## Yayınlama
GitHub Pages, Netlify veya Vercel'e klasörü olduğu gibi yükleyebilirsiniz (ücretsiz).
