# URME — Aluniș–Colți yürüyüş rehberi (Buzău Dağları)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Aluniș Retreat'ten başlayan dairesel bir yürüyüş için tek bir HTML dosyasında çevrimdışı bir rehber: orman, şifalı bitkiler, kehribar, fosiller ve Aluniș Kayaya Oyma Yapı Topluluğu. Bilgilendirme amaçlıdır ve resmî değildir.

**Canlı uygulama:** https://chiuta.github.io/URME/

![Screenshot](screenshot.en.png)

## Nedir

URME ("Dağın katmanlarında bir gün"), okunacak bir rehberdir, bir navigasyon uygulaması değildir. Yaklaşık 11 km'lik (tahmini bir değer, GPS ile ölçülmedi) ve 5–6 saatlik bir döngüyü tematik duraklarla anlatır: orman ve canlıları, şifalı bitkiler, Colți kehribarı, fosiller ve kabartma, Aluniș Kaya Kilisesi ve gece gökyüzü üzerine bir bölüm. Sayfa bir güvenlik kutusuyla başlar ve bir "Practic" (Pratik) bölümüyle biter (özet, organizatör tarafından yayımlanan iletişim bilgileri, kaynaklar).

## Özellikler

Kodda doğrulandı:
- Görünür "Siguranță în munte" (Dağda güvenlik) kutusu: hava durumu, ekipman, 112, patika işaretlemesi/durumu konusunda garanti verilmemesi, haritanın ve GPS'in sınırları.
- **Saha rehberi (2.0)**: kendi rota noktalarınızı yerinde işaretleyin (konum yalnızca düğmeye bastığınızda okunur), her birini bir kartla bağlayın; isteğe bağlı GPS rehberi 25/50/100 m içinde olduğunuzda kartı duyurur ve açar; elle "Sonraki durak" modu GPS olmadan çalışır. Önceden tanımlı koordinat yoktur, hiçbir şey telefondan çıkmaz.
- Döngünün kendi şematik SVG haritası (harici harita karoları yok), bir göstergeyle; dar ekranda yana kaydırılır.
- Katlanabilir "In English — safety and essentials for visitors" (İngilizce — ziyaretçiler için güvenlik ve temel bilgiler) bölümü (güvenlik kutusunun altında, `lang="en"`): "Siguranță în munte" kutusunun, temel verilerin (mesafe, süre, zorluk, mevsim) ve "Ce iei cu tine" (Yanına ne alacaksın) listesinin yeni bilgi içermeyen sadık bir çevirisi; sayfanın geri kalanı Romence kalır.
- İşaret kutulu ve sayaçlı ("9 üzerinden X hazır") ekipman listesi; işaretler artık tarayıcıda saklanır ("Yeni özellikler"e bakın). "Copiază ce îmi mai trebuie" (Hâlâ ihtiyacım olanı kopyala) düğmesi yalnızca işaretlenmemiş öğeleri panoya kopyalar.
- Gün planlayıcı ("Pornire" bölümü): bir tarih ve bir hareket saati için gün doğumunu, gün batımını ve sivil alacakaranlığı (Colți bölgesi, yakl. 45,38° K, 26,40° D, Vikipedi'ye göre, 11 Ekim 2026'da erişildi) Romanya saatiyle (yaz/kış saati değişikliği dahil) yerel olarak hesaplar; önerilen en geç hareket saatini (6 saatlik patika + 1 saat yedek) ve rehberin 5–6 saatlik tahmini için gün batımından önceki payı verir; dönüş gün batımından sonra olacaksa uyarır. Basitleştirilmiş bir astronomik algoritma; 11 Ekim 2026'da Buzău için bir kamusal hesaplayıcıyla karşılaştırılarak doğrulandı (birkaç dakikalık farklar, konumla açıklanabilir); engebeyi hesaba katmaz.
- Geçerli bölümün vurgulandığı bölümlere göre gezinme; gündüz/gece anahtarı (açılışta sistem ayarını izler); yazdırma stili.
- Katlanabilir bölümler (madenin tarihi, "Alte urme din jur" (Çevredeki diğer izler), "De ce se numește URME" (Neden URME deniyor)).

## Yeni özellikler (1.1.0)

- **Gökyüzü haritası** ("Noaptea" (Gece) bölümü): tarihi ve saati seçersiniz (Romanya saati, yaz/kış saati değişikliği dahil) ve uygulama Colți–Aluniș bölgesinin (yakl. 45,38° K, 26,40° D) üzerindeki gökyüzünü çizer: 5. kadire kadar yıldızlar (Hipparcos kataloğundan 1627), takımyıldız şekilleri ve Romence adları, Güneş, Ay (evresi çizilmiş olarak) ve Merkür–Satürn gezegenleri. Haritanın altında cisimlerin yükseklik ve azimutunu, Ay'ın evresini, doğuş ve batışını ve bir "karanlık gökyüzü" göstergesini (Güneş −18° altında ve Ay ufkun altında) içeren bir tablo görünür. Hesaplama `fff-kit` efemerisleriyle yerel olarak yapılır (ölçülen hatalar: JPL DE421/423'e göre Güneş, Ay ve gezegenler için 3″'nin altında; bkz. `fff-kit/docs/ephem.md`).
  - **Sınırlar:** Samanyolu'nu, bulutları, ışık kirliliğini veya engebeyi çizmez (dağ gerçek ufku yükseltir); 5. kadirden sönük yıldızlar ve Uranüs ile Neptün gezegenleri (çıplak gözle görülmez) yoktur. Harita planlama içindir, güvenlik için değildir.
- **Ekipman listesi ziyaretler arasında saklanır** (`localStorage`, anahtar `urme.gear`), gökyüzü haritasındaki "Figuri" (Şekiller) ve "Nume" (Adlar) işaretleri de öyle (`urme.sky`). "Transparență" (Şeffaflık) penceresinden bir `.fff.json` yedeği alabilirsiniz (alt bilgideki sürüme basın).
- **Basılı saha föyü** ("Pornire" bölümü, "Tipărește fișa de teren" (Saha föyünü yazdır) düğmesi): güvenlik, 112, planlayıcıdan gün ışığı saatleri, işaretlerinizle ekipman listesi ve yayımlanmış rehbere giden (yerel olarak üretilen) bir QR kodu içeren bir sayfa. JavaScript olmadan veya QR modülü olmadan föy görünmez / kodsuz görünür.
- **Şeffaflık** (alt bilgideki sürüme basarak): ağ (0 harici istek), saklanan anahtarlar, SHA-256'lı dosya.

Arayüz 8 dillidir (RO, EN, FR, IT, ES, PT, DE, HU); uzun rehber metni Romence kalır ve Romence dışındaki çeviriler otomatiktir, anadili konuşanlarca doğrulanmamıştır.

## "fff-kit" kiti

`index.html` içine yapıştırılan modüller: `core`, `label`, `bundle`, `qr`, `ephem`, `ephem-stars` (rehberin üstüne toplam yaklaşık 455 kB). Bunlar olmadan rehber tamamen işlevsel kalır (test edildi): gökyüzü haritası görünmez. Yıldız kataloğunun verileri ve lisansları: `fff-kit/THIRD-PARTY.md` (Hipparcos/ESA, d3-celestial BSD-3-Clause, hipparcos-catalog MIT). `app.json` ağı, izinleri ve SHA-256'yı açıklar.

## Testler

`node tests/fff-r8.test.mjs` (Playwright, ağ engellenmiş; 69 kontrol): 26 Ekim 2026'daki dolunay ve 2 Ağustos 2027'deki yeni ay, planlayıcıda gün batımındaki Güneş (bağımsız NOAA algoritması) dört tarihte, yüksekliği ≈ enlem olan Kutup Yıldızı, yaz/kış saat dilimi, işaretlerin kalıcılığı, `.fff.json` paketi, föy ve yazdırma modu (tek sayfalık PDF), axe-core 0 ihlal (açık ve koyu tema, 360 px, iletişim kutusu), kit olmadan.

## Kullanım kılavuzu

1. Yürüyüşü planlamadan önce "Siguranță în munte" kutusunu okuyun.
2. "Pornire" bölümünü (neler alınmalı, kurallar, mevsimler) gözden geçirin ve ekipman listesini işaretleyin.
3. Durakların sırası için "Hartă" (Harita) bölümüne bakın; navigasyon için kullanmayın.
4. Aşamaları (Plante, Chihlimbar, Fosile, Aluniș, Noaptea) gezinme çubuğundan istediğiniz sırayla okuyun.
5. "Practic" bölümünde özeti ve organizatör tarafından yayımlanan iletişim bilgilerini bulursunuz (doğrudan kontrol edin).
6. Sayfayı yazdırabilirsiniz; gündüz/gece anahtarı sağ üst köşededir.

## Gizlilik ve ağ

- **Depolama:** yalnızca tarayıcıya yerel `localStorage`: `urme.gear` (ekipman listesi işaretleri) ve `urme.sky` (gökyüzü haritasının iki tercihi). `sessionStorage`, IndexedDB veya çerez kullanmaz; verileri "Transparență" bölümünden silebilirsiniz.
- **Ağ:** hiçbir ağ isteği yapmaz (`fetch`, betik, yazı tipi, görsel veya harici harita yok). Sayfadaki CSP harici bağlantıları engeller. Harici bağlantılar (`tabara.asfan.online` ve aşağıda listelenen resmî kaynaklar) yalnızca tıklarsanız açılır; uygulamanın kendisi onlara istek yapmaz.
- **İzinler:** hiçbir izin istemez (konum, kamera veya mikrofon kullanmaz). Uygulama konumunuzu izlemez.
- Hesap, telemetri veya trafik analitiği yoktur.

## Sınırlar ve uyarılar

- Bilgilendirme amaçlı, **resmî olmayan** bir rehber; patikanın işaretli, açık veya geçilebilir olduğunu garanti etmez ve topografik haritanın, yerel rehberin veya dağ kurtarma servisinin (Salvamont) yerini tutmaz. Acil durumda: **112**.
- Şematik bir harita; mesafeler, süreler ve rakımlar (~500–650 m) yaklaşıktır ve yazar tarafından GPS ile ölçülmemiştir.
- Şifalı bitkiler halk geleneğinden, eğitim amacıyla sunulur; **tıbbi tavsiye değildir**. Kesin olarak tanıyamadığınız bitkileri veya mantarları tüketmeyin; her türlü tedavi amaçlı kullanım için bir doktora veya eczacıya danışın.
- Colți ile Aluniș arasındaki bölge korunan bir doğal alanı içerir; orada kehribar veya fosil çıkarmak yasaktır.
- Bazı tarihî veriler (kilisenin yılları, ölçüler, kehribar madeni, 1578 bağışı) gelenekten veya yerel kaynaklardan gelir ve kaynaklar arasında farklılık gösterir; metinde doğrulanmamış olarak işaretlenmiştir.
- Organizatörün (Centrul de Artă Aluniș) iletişim bilgileri, programı ve ücretleri organizatör tarafından yayımlanmış olanlardır ve güncelliğini yitirmiş olabilir. Rehber organizatör tarafından hazırlanmamıştır.
- ASFAN kampı bölümü organizatörlerin bakış açısını yansıtır; tanımlanamayan havacılık-uzay olaylarının doğrulanmış bir bilimsel açıklaması yoktur.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan çalışır.

## Kendi noktalarınızın GPX dışa aktarımı

"Field guide" (Saha rehberi) içinde **Export GPX** düğmesi, **yalnızca uygulamanın kendi verilerinden: sizin işaretlediğiniz noktalardan** (2.2.0'dan itibaren isteğe bağlı olarak kaydettiğiniz rota da; aşağıya bakın) (istek üzerine okunan GPS konumu) oluşturulmuş bir GPX 1.1 dosyası indirir. Konumu olan her nokta bir `<wpt>` olur (ad = etiketiniz veya kart başlığı; açıklama = bağlı kart, yaklaşma yarıçapı, GPS doğruluğu, "visited" (ziyaret edildi)) ve noktalar, işaretleme sırasıyla, bir `<rte>` rotası da oluşturur. Konumu olmayan noktalar dışa aktarılmaz; önceden tanımlı koordinat ve "resmî" bir patika yoktur. Dosya kaydedilmiş bir iz (`<trk>`) değildir ve güvenli veya işaretli bir rotayı **garanti etmez**. Yerel olarak üretilir; hiçbir şey gönderilmez.

## Resmî haritalar ve kaynaklar (doğrulanmış bağlantılar)

"Practic" bölümünde, **27 Ekim 2026'da web'de kontrol edilmiş** resmî kaynaklara bağlantılar vardır (sayfalar açıldı ve tarif edilen içeriği barındırıyor; aynı kalacaklarını garanti edemeyiz):

- [Buzău Land UNESCO Geopark — Haritalar ve kitaplar](https://tinutulbuzaului.org/harti-si-carti/): kayaya oyma yerleşimler rehberi dahil ücretsiz PDF haritalar ve rehberler;
- [Buzău İl Konseyi — Kayaya oyma kalıntılar](https://cjbuzau.ro/vestigiile-rupestre/): Aluniș dahil kayaya oyma kalıntıların resmî tanıtımı;
- Salvamont România (A.N.S.M.R.): [servis haritası](https://www.salvamontromania.ro/harta-salvamont.php), [bölgesel dağılım](https://www.salvamontromania.ro/module.php?node=repartitie_teritoriala) ve [Salvamont uygulaması](https://www.salvamontromania.ro/aplicatia-salvamont.php) (konumunuzla SOS çağrısı, yalnızca Romanya'da kayıtlı telefon numaraları için).

**Güvenlik notu:** 27 Ekim 2026'da kontrol edildiğinde, "Repartiție teritorială" içindeki il listesi Buzău İli için bir Salvamont servisi içermiyordu ve yerel basın ([Puterea.ro, 13 Ocak 2024](https://www.puterea.ro/?p=306423)) bunun kurulmadığını bildirdi. Yakınlarda bir yerel ekip olduğunu varsaymayın; acil durumda **112**'yi arayın. Colți–Aluniș bölgesi için bağlantı verilebilecek **işaretli patikaların resmî bir haritasını bulamadık**; rehber resmî değildir ve haritası şematiktir.

## GPX'te yürünen rota (isteğe bağlı, 2.2.0)

Saha rehberinde: varsayılan olarak kapalı **"Also record the route walked (memory only)"** (Yürünen rotayı da kaydet (yalnızca bellek)) onay kutusu. GPS rehberi açıkken konumlar yalnızca sayfada tutulur (localStorage'da değil; kapatınca veya "Delete all points" ile kaybolur), en fazla 3000 nokta, 100 m'den daha az doğru olan ölçümler ve birbirine 8 m'den yakın noktalar yok sayılır. "Export GPX" bu durumda `<rte>`'den sonra bir `<trk>` ekler (her nokta için UTC zamanıyla); kayıt olmadan GPX, 2.1'dekidir. **Simüle edilmiş** GPS konumlarıyla test edilmiştir (`tests/track-v22.test.mjs`), sahada değil. Yeni fr/it/es/pt/de/hu etiketleri makine çevirisidir.

**Değişmeyen:** bağlantı verilecek, Colți–Aluniș işaretli patikalarının resmî bir haritası yoktur. 27 Ekim 2026'daki bir arama yalnızca "Aluniș – Poiana Cozanei" föyünü (muntii-nostri.ro, kırmızı bant, 2,5 km) buldu; bu, yayımcı statüsü doğrulanmamış farklı bir rotadır, bu yüzden eklenmedi.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27
- İsteğe bağlı yürünen rota (yalnızca bellek) GPX'te `<trk>` olarak dışa aktarılır.

- **2.1.0 — 2026-10-27:** Kullanıcının işaretlediği noktaların **GPX** dışa aktarımı (Saha rehberi); 5 web'de doğrulanmış bağlantılı (Buzău Land Geopark, Buzău İl Konseyi, Salvamont România) "Resmî haritalar ve kaynaklar" bölümü ve bir 112 güvenlik notu; Durum/Çevrimdışı satırları; CHANGELOG.md (önceki: v2.0.0).

### 1.2.6 — 2026-10-23
- Gün planlayıcı: gece yarısını geçen bir dönüş saati artık 25:00–26:00 veya 28:30 yerine geçerli bir saat olarak (ör. 01:00) gösterilir; "gün batımından sonra" uyarısı değişmedi.
- Dokunmatik ekranlarda (`pointer: coarse`) küçük düğmeler ve tarih/saat alanları 44 px'lik bir dokunma hedefine sahiptir.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri/metin düzeltildi

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking karşıtı koruma.

### 1.2.2 — 2026-10-22
- Mobil: metin en az 12 px'tir ve düğmeler ile alanlar dar ekranlarda daha büyük dokunma hedeflerine sahiptir.

### 14 Ekim 2026 (v1.1.0)
- Yeni: yerel efemerisli gökyüzü haritası, kaydedilen ekipman listesi, QR'li basılı saha föyü, "Transparență" penceresi (fff-kit: core, label, bundle, qr, ephem, ephem-stars); `tests/fff-r8.test.mjs`. CSP: betik karması yeniden hesaplandı, başka değişiklik yok.

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü kayıt)
- Romence okumayan ziyaretçiler için İngilizce özet (güvenlik, temel veriler, ekipman); bölüm açıkken, açık ve koyu temada, 1280 ve 360 px'te axe 0 ihlal.

### 11 Ekim 2026 (ikinci kayıt)
- Gün planlayıcı (gün doğumu/gün batımı/sivil alacakaranlık, en geç hareket, gün batımından önceki pay) ve ekipman listesi için "Copiază ce îmi mai trebuie" düğmesi.
- "0 din 7 pregătite" (7'de 0 hazır) yedek metni düzeltildi (listede 9 öğe var).

### 11 Ekim 2026
- Organizatörün (Centrul de Artă Aluniș) programı ve ücreti artık uygulamada, 11 Ekim 2026'da yeniden kontrol edilemediklerini ve belirtilen sezonun (1 Ekim'e kadar) sona erdiğini belirten bir uyarı taşıyor.
- Doğrulama: axe 0 ihlal, 360 px'te yatay taşma yok.

## Lisans

MIT — `LICENSE` dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## English summary

URME, Aluniș ve Colți (Buzău Dağları, Romanya) yakınlarında yaklaşık 11 km'lik dairesel bir rota için tek dosyalı, çevrimdışı, Romence bir yürüyüş rehberidir: orman, şifalı bitkiler, kehribar, fosiller ve Aluniș'in kayaya oyma kilisesi. Bilgilendirme amaçlıdır ve resmî değildir, belirgin bir güvenlik uyarısı vardır, şematik bir SVG harita kullanır (navigasyon için değil), GPS kullanmaz ve hiçbir ağ isteği yapmaz; 1.1.0'dan beri localStorage'da yalnızca ekipman kontrol listesi işaretlerini ve iki gökyüzü haritası tercihini saklar. Yerel bir gün ışığı planlayıcısı (Colți bölgesi için gün doğumu/gün batımı) ve eksik ekipmanı kopyalama düğmesi içerir. MIT lisanslıdır.

1.1.0'daki yenilikler: Colți–Aluniș bölgesi için çevrimdışı bir gökyüzü haritası (5. kadire kadar yıldızlar, takımyıldız şekilleri, Güneş, evreli Ay, Merkür–Satürn gezegenleri; yerel efemerisler), kalıcı bir ekipman kontrol listesi, yayımlanmış rehbere QR kodlu tek sayfalık yazdırılabilir bir saha föyü ve "Şeffaflık" iletişim kutusu. Yalnızca Romence arayüz; bir navigasyon aracı değildir.
