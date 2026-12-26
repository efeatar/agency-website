# 05 — Finansal Plan ve Tahmin

Tarih: 2026-12-26 · Para birimi: HUF (Ft) · Hiçbir rakam gerçekleşmiş veri değildir.

Fiyatların tek kaynağı `02-services-pricing.md`. Tüm fiyatlar **[Öneri]**; saat, gider ve satış rakamları **[Varsayım]**.

## 1. Hedef
- **[Kesin karar]** Kurucunun aylık kişisel net gelir hedefi: **600.000 Ft, 23 Haziran 2027'ye kadar**. Hedeftir, garanti değil.
- **[Açık karar]** Kurye geliri bu hedefe dahil mi? Aşağıda ayrı gösterilir.

## 2. Hesap yöntemi ve vergi varsayımları
`Net = ajans cirosu + kurye (gider sonrası) − ajans giderleri − vergi ve prim`

| Konu | Kullanılan değer | Statü |
|---|---|---|
| Genel gider oranı, 2027 | %45 | Resmî gerekçeyle kontrol edildi: [2026. évi LXXX. törvény indokolás](https://njt.jog.gov.hu/jogszabaly/2026-80-K0-00), § 126 (erişim 2026-12-25) |
| Vergisiz gelir kısmı | 2.082.000 Ft/yıl (ciro olarak ~3,79M) | Beklenen değer; 2027 asgari ücret kararnamesine bağlı ([BKIK](https://bkik.hu/hirek/hirek/atalanyadozas-2027-ezekkel-az-osszegekkel-erdemes-szamolni)) |
| Üstü için | %15 SZJA + %18,5 TB + %13 SZOCHO = %46,5 | **Uzman doğrulaması gerekli** |
| Nappali öğrenci | asgari matrah yükümlülüğü yok varsayıldı | **Uzman doğrulaması gerekli** |
| Yıllıklandırma | ilgili ay 12 ay sürmüş gibi | Varsayım; gerçek 2027 vergisi yıl toplamına göre çıkar |
| Yaşa bağlı SZJA muafiyeti | yok sayıldı | Varsayım |
| Yerel işletme vergisi, oda aidatı | sabit gider içinde kaba pay | **Uzman doğrulaması gerekli** |

Átalányadóda gerçek giderler vergi matrahını düşürmez; yalnız cebe kalanı düşürür.

## 3. Müşteri karmaları
Bir müşteri kaç hizmet alırsa alsın **bir** müşteridir. Üst sınır **5 aktif aylık müşteri [Kesin karar]**.

| Kod | Ad | İçerik | Aylık Ft | Saat/ay | Ft/saat |
|---|---|---|---|---|---|
| M1 | Görünürlük | SEO 1 + Care 1 | 74.800 | 6 | 12.500 |
| M2 | Sosyal | Sosyal 1 + Care 1 | 84.800 | 11 | 7.700 |
| M3 | Büyüme | Sosyal 1 + Reklam 1 + Care 1 | 154.700 | 16 | 9.700 |
| M4 | Büyüme Plus | Sosyal 2 + Reklam 1 + Care 1 | 194.700 | 23 | 8.500 |
| M5 | SEO + Reklam | SEO 2 + Reklam 2 + Care 2 | 234.700 | 19 | 12.400 |
| M6 | Yerel Plus | SEO 2 + Care 1 | 114.800 | 10 | 11.500 |

1 / 2 / 3 = birinci / ikinci / üçüncü paket seviyesi (Care için Basic / Business / Premium). Karmalarda paket indirimi uygulanmadı; indirim verilirse sonuçlar düşer.

## 4. Üç senaryo (Haziran 2027, ortalama ay, yalnız ajans)

|  | Kötümser | Temel | İyimser |
|---|---|---|---|
| Aktif aylık müşteri | 2 | 3 | 5 |
| Karma | M1, M2 | M1, M2, M4 | M1, M2, M4, M4, M6 |
| Website satışı | 2 ayda 1 Starter | ayda 1 Starter | ayda 1 Standard |
| A. Aylık abonelik geliri | 159.600 | 354.300 | 663.800 |
| B. Tek seferlik website geliri | 124.500 | 249.000 | 399.000 |
| Reklam yönetim ücreti (A içinde) | 0 | 69.900 | 139.800 |
| Müşteri reklam bütçesi | gelir değil | gelir değil | gelir değil |
| **Ciro (A+B)** | **284.100** | **603.300** | **1.062.800** |
| Sabit gider | 75.000 | 100.000 | 130.000 |
| Freelancer (fiilen sipariş edilen) | 0 | 40.000 | 100.000 |
| Değişken gider | 10.000 | 20.000 | 35.000 |
| Vergi ve prim | 0 | 73.600 | 191.100 |
| **Kurucuya net** | **199.100** | **369.700** | **606.700** |
| 600.000 hedefine fark | -400.900 | -230.300 | 6.700 |

**Okuma:** Temel senaryo hedefin yaklaşık 230.000 Ft altında. Hedefi yalnız iyimser senaryo kıl payı geçiyor; bu **başarı planı sayılmaz**.

150.000 Ft freelancer rezervi gider değildir; tablodaki tutarlar yalnız o ay iş sipariş edilirse oluşur.

Sabit gider kalemleri (temel, varsayım): muhasebeci 27.500, AI/tasarım araçları 25.000, e-posta/domain/telefon 7.500, ulaşım/baskı/pazarlama 20.000, yerel vergi/oda/tampon 20.000. Teklif alınmadı.

## 5. Çalışma kapasitesi (saat/ay)

|  | Kötümser | Temel | İyimser |
|---|---|---|---|
| Abonelik üretimi | 17 | 40 | 73 |
| Website üretimi (ortalama) | 12,5 | 25 | 40 |
| Freelancera giden (~6.000 Ft/saat) | 0 | −7 | −17 |
| Satış ve demo | 30 | 35 | 40 |
| Yönetim ve müşteri iletişimi | 12 | 16 | 20 |
| **Kurucu toplam** | **72** | **109** | **156** |

Kurucunun ajansa ayırabileceği süre **[Açık karar]**. Geçici varsayım: ayda en çok ~120 saat (haftada ~28). İyimser senaryo (~156) bunu **aşıyor**: ya daha çok freelancer (net düşer) ya daha az satış.

## 6. Hedef için gereken ciro
Temel gider yapısıyla (160.000 Ft):

| Kurye brüt geliri (varsayım) | Kurye saati (~3.000 Ft/saat) | Gereken ajans cirosu |
|---|---|---|
| 0 | 0 | 912.800 |
| 100.000 | 33 | 826.200 |
| 200.000 | 67 | 739.600 |
| 300.000 | 100 | 653.100 |

Kurye için %10 doğrudan gider varsayıldı. Kurye brütü, saatlik kazancı ve gideri **gerçek veri değil**; ilk ayların kayıtlarıyla değiştirilmeli. Kurye geliri aynı işletmeden faturalanıyorsa vergisiz kısmı ve AAM sınırını ajansla paylaşır (**Açık karar**: hangi kanaldan faturalanıyor?).

## 7. Senaryolar + kurye katkısı (kişisel net, ayrı gösterim)

| Kurye brütü | Kötümser | Temel | İyimser |
|---|---|---|---|
| 0 | 199.100 | 369.700 | 606.700 |
| 100.000 | 271.500 | 434.100 | 671.100 |
| 200.000 | 336.000 | 498.500 | 735.500 |
| 300.000 | 400.400 | 563.000 | 799.900 |

Temel senaryo + 200.000 kurye hedefe yaklaşır; ama saat yükü ~109 + ~67 = ~176 saat/ay olur, üstüne üniversite. Sürdürülebilirliği doğrulanmadı.

## 8. Temel senaryoyu hedefe yaklaştıran karmalar (kurye hariç)

| Seçenek | Karma | Ciro | Net | Üretim saati | Toplam saat (+35 satış, +16 yönetim) | 120 saati aşan kısım freelancera verilirse net |
|---|---|---|---|---|---|---|
| H1: 3 büyük müşteri + Starter site | M5, M5, M5 | 953.100 | 630.000 | 82 | 133 | 552.000 |
| H2: 5 karışık müşteri + Starter site | M2, M5, M6, M6, M6 | 912.900 | 600.100 | 85 | 136 | 504.100 |
| H3: 4 karışık müşteri + Standard site | M2, M3, M5, M6 | 988.000 | 656.000 | 96 | 147 | 494.000 |
| H4: 5 küçük/orta müşteri + Standard site | M1, M1, M3, M6, M6 | 932.900 | 615.000 | 88 | 139 | 501.000 |

**En önemli sonuç:** hiçbir karma, 120 saat varsayımı içinde kalarak ve freelancersız 600.000 nete ulaşmıyor. Freelancer ücreti eklenince dördü de hedefin altına düşüyor.

**Öneri:** H1 yönünde ilerle (saat başı en yüksek gelir, en az toplam saat). M5 gibi SEO + reklam karmalarını öne çıkar; yalnız sosyal medya (M2) satma, saat başı geliri en düşük. H1'i 13 saat freelancerla 120 saate indirip hedefi tutturmak için fiyatların yaklaşık %7 yukarıda olması gerekir. Zayıf yanı: referans olmadan 3 adet 234.700 Ft'lik müşteri bulmak kanıtlanmadı ve bir müşteri kaybı hedefi düşürür. Haftada 33+ saat ayırabiliyorsan (ayda ~140) H1 freelancersız mümkün olur.

Kapasite kuralı: yalnız Care alan müşteri de mevcut tanıma göre slot tutar **[Açık karar]**; 5 slot yalnız 14.900 Ft'lik Care ile dolarsa abonelik geliri 74.500 Ft'de kalır.

## 9. Duyarlılık (temel senaryo)

| Durum | Net | Fark |
|---|---|---|
| Temel | 369.700 | 0 |
| M4 müşterisi ayrılır | 224.800 | -144.900 |
| O ay site satılamaz | 184.400 | -185.300 |
| Cironun %10'u geç tahsil edilir | 324.800 | -44.900 |
| Tüm fiyatlarda %10 indirim | 324.800 | -44.900 |
| Giderler %25 yüksek | 329.700 | -40.000 |

Minimum sözleşme olmadığı için müşteri kaybı 15 gün + dönem sonu içinde gelire yansır.

## 10. Ocak–Haziran 2027 rampası (vergi öncesi, nakit)
Website tahsilatı: %40 satış ayında, %30+%30 sonraki ayda (varsayım). Aylıklar peşin. Hepsi Starter site.

**Temel**

| Ay | Müşteri | Satılan site | Tahsilat | Gider | Vergi öncesi |
|---|---|---|---|---|---|
| Oca | 0 | 0 | 0 | 100.000 | -100.000 |
| Şub | 0 | 0 | 0 | 100.000 | -100.000 |
| Mar | 1 | 1 | 174.400 | 130.000 | 44.400 |
| Nis | 2 | 0 | 309.000 | 140.000 | 169.000 |
| May | 2 | 1 | 259.200 | 150.000 | 109.200 |
| Haz | 3 | 1 | 603.300 | 160.000 | 443.300 |

**Kötümser**

| Ay | Müşteri | Satılan site | Tahsilat | Gider | Vergi öncesi |
|---|---|---|---|---|---|
| Oca | 0 | 0 | 0 | 75.000 | -75.000 |
| Şub | 0 | 0 | 0 | 75.000 | -75.000 |
| Mar | 0 | 1 | 99.600 | 75.000 | 24.600 |
| Nis | 1 | 0 | 224.200 | 80.000 | 144.200 |
| May | 1 | 0 | 74.800 | 80.000 | -5.200 |
| Haz | 2 | 1 | 259.200 | 85.000 | 174.200 |

Haziran nakdi, 4. bölümdeki ortalama aydan farklıdır (tahsilat zamanlaması). 23 Haziran hedef tarihine temel rampa ulaşmıyor.

Satış hunisi oranları henüz ölçülmedi; Şubat sonundan itibaren gerçek verilerle değiştirilmeli (`03-sales-acquisition.md`).

## 11. Sınır kontrolleri
- AAM 2026: 20M Ft; 6 Aralık başlangıcı için orantılı 20.000.000 × 26/365 ≈ **1.424.658 Ft** (gün formülü varsayım). Kurye + ajans birlikte.
- AAM 2027: 22M Ft ([NAV](https://nav.gov.hu/ado/afa/2027-tol_emelkedik_az_alanyi_adomentesseg_ertekhatara)). İyimser ayın yıllık karşılığı ~12,8M + kurye: sınırın altında.
- Reklam bütçesi ajans hesabından geçerse ciroya sayılabilir; model bunu içermiyor (**Uzman doğrulaması gerekli**).
