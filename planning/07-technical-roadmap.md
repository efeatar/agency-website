# 07 — Teknik Yol Haritası (yalnız plan)

Tarih: 2026-12-26 · **Kod yazılmadı.** Website geliştirme ayrı bir aşamadır ve kurucunun açık onayıyla başlar.

## 1. İlkeler
Önce statik. Ücretli bir ihtiyaç doğmadan veritabanı, giriş sistemi veya CMS yok. Onaysız yayın yok.

## 2. Teknoloji [Öneri]
| Katman | Seçim | Neden |
|---|---|---|
| Framework | Astro + TypeScript | içerik sitesi, az JavaScript, çok dillilik |
| Stil | Tailwind CSS + tasarım token'ları | marka ve müşteri temaları kolay |
| İçerik | Git'te Markdown/JSON | ücretsiz, sürümlü |
| Form | serverless fonksiyon + bot koruması + e-posta | küçük saldırı yüzeyi |
| Hosting | Cloudflare | düşük başlangıç maliyeti |
| Analitik | çerez kullanmayan analitik + Search Console | rıza çözümü olmadan reklam pikseli yok |

Sürümler, ücretsiz katman sınırları ve ticari kullanım şartları **kodlama başlamadan yeniden kontrol edilir**.

## 3. Site kapsamı [Öneri]
- `/en/` ve `/hu/`; ayrı URL, `hreflang`; IP'ye göre zorla yönlendirme yok. Türkçe açılışta yok [Kesin karar].
- Sayfalar: ana sayfa, hizmetler, paketler, işler (etiketli konseptler), süreç, hakkımızda, iletişim, yasal (imprint, gizlilik, şartlar).
- Sahte yorum, logo veya istatistik yok.
- Renkler `01-business-strategy.md`; ő, ű harfleri ve kontrast test edilir.

## 4. Kalite ve güvenlik [Öneri]
WCAG 2.2 AA hedefi; LCP < 2,5 sn, CLS < 0,1, INP < 200 ms. 2FA, gizli anahtarlar repoda değil, güvenlik başlıkları, hız sınırlama, GDPR'a uygun asgari veri.

## 5. Fazlar [Öneri]
| Faz | Ne zaman | Çıktı |
|---|---|---|
| 0 | planlama onayı | kesin kapsam ve fiyat |
| 1 | ayrı onaydan sonra | marka kiti, EN+HU site, 2 sektör konsepti |
| 2 | ilk satışlardan sonra | müşteri başlangıç şablonu, kontrol listeleri |
| 3 | 2027 2. çeyrek+ | CRM ve ilk otomasyonlar |
| 4 | tekrarlanan ihtiyaç kanıtlanınca | SaaS keşfi |

Müşteri siteleri ayrı özel repolarda tutulur.
