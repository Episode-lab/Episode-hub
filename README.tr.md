# Multi-LLM Chat Hub: ChatGPT, Claude, Gemini, Qwen ve DeepSeek'e aynı anda sorun

[English](README.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · **Türkçe** · [Español](README.es.md)

[Gizlilik](PRIVACY.tr.md) · [Sorumluluk reddi](DISCLAIMER.tr.md)

![Chrome extension](https://img.shields.io/badge/Chrome_extension-Manifest_V3-E8761F) ![Chrome](https://img.shields.io/badge/Chrome-116%2B-2d2d2d) ![Version](https://img.shields.io/badge/version-1.0.2-E8761F) [![License: MIT](https://img.shields.io/badge/license-MIT-2d2d2d)](LICENSE) ![No server](https://img.shields.io/badge/server-none-2d2d2d) ![Experiment](https://img.shields.io/badge/status-experiment-8a8a8a)

**Multi-LLM Chat Hub, birden fazla yapay zekâ sohbetini (LLM) karşılaştırmak için ücretsiz, açık kaynaklı bir Chrome eklentisidir.** Chrome'da eklenti ilk adıyla görünür: **Episode Hub**. Bir sohbete (lider) soru yazarsınız ve **Ask all** düğmesine basarsınız. Eklenti aynı soruyu diğer sohbetlere (takipçiler) gönderir, yanıtlarını toplar ve lidere iletir. Lider son özeti yazar.

Eklenti tarayıcıda, zaten oturum açtığınız sohbet siteleriyle çalışır. API anahtarı gerektirmez ve sunucusu yoktur. Kendi yaptığı tek ağ isteği, GitHub'a yapılan ve kapatabileceğiniz günlük güncelleme denetimidir.

*Keywords: multi-LLM chat, ask several AI chats at once, compare ChatGPT Claude Gemini Qwen DeepSeek answers, AI answer comparison, LLM comparison, multi-chat, Chrome side panel extension, Manifest V3, no API key, privacy.*

**Ne işe yarar.** Bir soru birkaç sohbete gider: ChatGPT, Claude, Gemini, Qwen, DeepSeek, Muse veya sizin eklediğiniz bir sohbet sitesi. Her yanıtı tek bir panelde görürsünüz. Lider sohbet, tüm yanıtların tek bir özetini yazar. Böylece sekmeler arasında metin kopyalamadan modelleri karşılaştırabilirsiniz.

**Sorumluluk reddi.** Bu proje bir deneydir. Bilgi amacıyla ve kişisel, ticari olmayan kullanım için, kendi riskinizle ve sorumluluğunuzda sunulur. Bazı sohbet hizmetleri (ChatGPT, Claude, Gemini, Qwen) şartlarında mesajların otomatik gönderilmesini yasaklar ve hesabınız kısıtlanabilir. Eklenti hiçbir sonucu garanti etmez ve sohbetlerin yanıtları yanlış olabilir. Bkz. [DISCLAIMER.md](DISCLAIMER.tr.md).

## 1.0.2 sürümündeki yenilikler

<img src="docs/img/whats-new-1.0.2.png" width="360" alt="Episode Hub 1.0.2 paneli: yedi dilli açık dil listesi">

| Yenilik | Ne yapar |
|---|---|
| **Yedi arayüz dili** | Panel, sohbet sayfasındaki düğme ve sekme grubunun adı şu dillerde kullanılabilir: English, Русский, Українська, Deutsch, Français, Türkçe, Español. |
| **Tek dil listesi** | Panelin üstündeki tek liste, EN / RU düğmelerinin yerini aldı. Seçim kaydedilir. |
| **İlk açılışta tarayıcı dili** | İlk açılışta uzantı tarayıcı dilini kullanır. Bu dil listede yoksa İngilizceyi kullanır. |
| **Sohbetlere sizin dilinizde istekler** | Ana sohbet talimatı, hakem görevi, 13 rol ve yanıt uzunluğu, sade dil ve doğal üslup istekleri sohbetlere seçilen dilde gönderilir. |

Resim, paneldeki dil listesini gösterir.

## 1.0.1 sürümündeki yenilikler

<img src="docs/img/whats-new-1.0.1.png" width="360" alt="Episode Hub 1.0.1 paneli: üstte güncelleme bildirimi, Human style anahtarı, Settings içinde Check for updates anahtarı">

| Yeni | Ne yapar |
|---|---|
| **Human style** anahtarı | Her sohbetten doğal, konuşma diliyle yanıt vermesini ister: kalıp ifadeler yok, daha az liste. Plain language'ı kapatır. Yalnızca isteği değiştirir. |
| **Güncelleme denetimi** | Eklenti günde bir kez GitHub'dan en son sürümün numarasını sorar. Daha yeni bir sürüm varsa panelin üstünde bağlantılı bir satır görünür. Hiçbir şey indirilmez veya kurulmaz. Denetimi Settings içinden kapatabilirsiniz. |
| **Araç ipuçları** | Paneldeki her düğmenin, anahtarın ve alanın kısa bir ipucu vardır. |
| **Oturum açma bağlantıları** | Kurulum ekranında her sohbetin, sitesini açan bir bağlantısı vardır; böylece önce oturum açabilirsiniz. |
| **Hazır istemler** | Kılavuz ve Settings, yerleşik istemlerin kendi istemlerinizle değiştirilebileceğini belirtir. |

Görsel, güncelleme bildiriminin bir örneğini gösterir.

## Desteklenen sohbetler

| Sohbet | Site |
|---|---|
| ChatGPT | chatgpt.com |
| Claude | claude.ai |
| Gemini | gemini.google.com |
| Qwen | chat.qwen.ai |
| DeepSeek | chat.deepseek.com |
| Muse | muse.ai |
| Kendi sohbetiniz | panelde adresiyle eklediğiniz herhangi bir sohbet sitesi |

Chrome 116 veya daha yeni, bilgisayarda (Android'de değil).

## Kurulum
Eklenti Chrome Web Store'da yoktur. Elle kurun. Yaklaşık iki dakika sürer ve hesap gerektirmez.

**Gerekenler:** Bilgisayarda (Windows, macOS veya Linux) Chrome 116 veya daha yeni. Diğer Chromium tarayıcıları (Edge, Brave) genellikle çalışır.

### Adım 1. İndirin ve arşivden çıkarın
[Releases sayfasını](../../releases/latest) açın ve `episode-hub-1.0.2.zip` dosyasını indirin. Dosyayı silmeyeceğiniz bir klasöre çıkarın (örneğin `Documents/episode-hub`). Chrome, eklentiyi her başlatıldığında bu klasörden okur.

### Adım 2. Eklentiler sayfasını açın
Adres çubuğuna `chrome://extensions` yazın ve Enter'a basın.

![Extensions sayfası](docs/img/install-1-extensions.png)

### Adım 3. Geliştirici modunu açın
Sağ üstteki anahtarı kullanın. **Load unpacked** düğmesi görünür.

![Geliştirici modu açık](docs/img/install-2-developer-mode.png)

### Adım 4. Klasörü yükleyin
**Load unpacked** düğmesine basın ve arşivden çıkardığınız klasörü seçin: `manifest.json` dosyasını içeren klasörü. ZIP dosyasını seçmeyin ve ZIP içindeki bir klasörü seçmeyin.

![manifest.json içeren klasörü seçin](docs/img/install-3-choose-folder.png)

Episode Hub listede görünür.

![Episode Hub kuruldu](docs/img/install-4-loaded.png)

### Adım 5. Açın
Adres çubuğunun yanındaki Episode Hub simgesine tıklayın. Simgeyi görmüyorsanız yapboz simgesine basın ve Episode Hub'ı sabitleyin. Yan panel açılır.

![Episode Hub paneli](docs/img/install-5-panel.png)

**Güncelleme:** Yeni ZIP dosyasını indirin, eski klasörün üzerine çıkarın, `chrome://extensions` sayfasını açın ve Episode Hub kartındaki yenileme okuna basın. Chrome, elle kurulmuş bir eklentiyi kendiliğinden güncellemez; yeni bir sürüm çıktığında panel size bildirir (bkz. [Güncelleme denetimi](#güncelleme-denetimi)).

**Kaldırma:** `chrome://extensions` sayfasında Episode Hub kartındaki **Remove** düğmesine basın. Bu işlem eklentinin tüm verilerini de siler.

**Sorunlar.** Chrome "Manifest file is missing" diyorsa yanlış klasörü seçmişsiniz: `manifest.json` içeren klasörü seçin. Eklenti yeniden başlatmadan sonra kapalıysa klasörün taşınmadığını veya silinmediğini kontrol edin.

Alternatif: Depoyu indirin (Code → Download ZIP) ve 5. adımda `extension` klasörünü yükleyin.

## İlk başlatma
1. Episode Hub simgesine tıklayın. Yan panel açılır.
2. İstediğiniz sohbetleri işaretleyin ve lideri seçin.
3. **Start** düğmesine basın ve sitelere erişime izin verin.
4. Bir sohbet "Sign-in needed" diyorsa **Open** düğmesine basın ve oturum açın.

## Nasıl kullanılır
1. Sorunuzu liderin giriş kutusuna yazın.
2. Giriş kutusunun üstündeki **Ask all** düğmesine basın.
3. Başka bir şey yapın: eklenti sekmeleri değiştirmez.
4. Özeti lider sohbette okuyun. Takipçilerin yanıtları panelde gösterilir.

Soruyu netleştirmek için aynı düğmeye basın: takipçiler aynı konuşmaları sürdürür.

## Özellikler
- **Continue veya New chat.** Takipçiler liderin konuşmasını izler veya her soru boş sohbetlere gider.
- **New topic**, her yerde boş sohbetler açar. **Pass context**, liderin son yanıtlarını takipçilere gönderir.
- **Sabit özet biçimi:** Conclusion, Who answered what (✅ ⚠️ ❌ içeren tablo), Disagreements, Summary. Modlar: Short, Extended, Expert.
- **Judge.** Lider yanıtları birleştirmez, onlar hakkında karar verir. Yanıtlar model adları olmadan, harflerle gelir.
- **Role.** 13 hazır rol veya kendi rolünüz. Tüm sohbetler bu rolde yanıt verir.
- **Plain language.** Tüm sohbetlerden kısa, basit cümleler yazmasını ister.
- **Human style.** Tüm sohbetlerden doğal, konuşma diliyle yanıt vermesini ister: kalıp ifadeler yok, daha az liste. Açmak, Plain language'ı kapatır. Yalnızca isteği değiştirir; metni kimin yazdığını değiştirmez.
- **Open all chats / Close all windows** düğmeleri. Sabitlenmiş sekmeler açık kalır.
- **Yedi dilde** arayüz: English, Русский, Українська, Deutsch, Français, Türkçe, Español. Dil, paneldeki tek bir listeden seçilir. İlk açılışta uzantı tarayıcı dilini kullanır; bu dil listede yoksa İngilizceyi kullanır.
- Hazır istemler (lider talimatı, hakem metni, 13 rol) önceden doldurulmuştur. Talimatı ayarlarda değiştirebilir veya kendi rolünüzü tanımlayabilirsiniz.
- Kontrollerin ve ayarların yanındaki **araç ipuçları**, her birinin ne yaptığını açıklar.
- **Oturum açma bağlantıları.** Kurulum ekranında her sohbetin altında, sohbet sitesini yeni sekmede açan bir bağlantı vardır; henüz hesabınız yoksa oturum açabilirsiniz.

## Güncelleme denetimi
Chrome, elle kurduğunuz bir eklentiyi güncellemez. Bu yüzden panel, daha yeni bir sürüm olduğunda size bildirir.

- Eklenti günde bir kez GitHub API'sinden en son sürümün numarasını ister ve kurulu sürümle karşılaştırır.
- Sürüm daha yeniyse panelin üstünde bir satır görünür: **Update available: X.Y.Z**, sürüm sayfasına bir bağlantı ve nasıl güncelleneceğine dair kısa bir ipucu.
- Eklenti hiçbir şey indirmez ve çalıştırmaz. [Kurulum](#kurulum) bölümünde anlatıldığı gibi kendiniz güncellersiniz.
- İstek çerez ve sizinle veya sohbetlerinizle ilgili hiçbir veri taşımaz. GitHub, her web isteğinde olduğu gibi IP adresinizi görür.
- Kapatmak için panelde **Settings** bölümünü açın ve **Check for updates** anahtarını kapatın. Bundan sonra istek yapılmaz.

## İzinler
| İzin | Neden |
|---|---|
| `storage` | Ayarlar, soru sayacı ve sekme bağlantıları tarayıcınızda kalır. |
| `tabs`, `tabGroups` | Sohbet sekmelerini açmak ve takipçileri tek bir grupta toplamak. |
| `scripting` | Sohbet sayfasına **Ask all** düğmesini eklemek ve yanıtı okumak. |
| `sidePanel` | Paneli sağda göstermek. |
| `alarms` | Bir tur sürerken arka plan işlemini uyanık tutmak ve günlük güncelleme denetimini çalıştırmak. |
| `api.github.com` | GitHub'dan en son sürümün numarasını istemek (güncelleme denetimi, kapatılabilir). |
| Site erişimi (başlangıçta sorulur) | Yalnızca işaretlediğiniz sohbetlerin siteleri. |

## Gizlilik ve güvenlik
- Eklentinin sunucusu yoktur ve yazarına hiçbir şey göndermez. Kendi yaptığı tek ağ isteği güncelleme denetimidir: günde bir kez, anahtar açıksa GitHub'dan en son sürümün numarasını ister. Kullanıcı verisi gönderilmez; GitHub, her web isteğinde olduğu gibi IP adresinizi görür. Bkz. [PRIVACY.md](PRIVACY.tr.md).
- Lider sohbet diğer sohbetlerin yanıtlarını alır, her takipçi ise sorunuzu ve önceki özeti alır. Seçilen tüm sitelere göstermek istemediğiniz hiçbir şeyi yazmayın.
- Yalnızca metin iletilir. Dosyalar ve resimler gönderilmez.
- "Ben robot değilim" denetimini sizin geçmeniz gerekir. Eklenti bunu atlatmaz.

## Bir şey çalışmazsa
- **"Input box not found" veya "Answer not found".** O sohbete elle herhangi bir soru sorun, sonra panelde **Show with the mouse** düğmesine basın ve ipuçlarını izleyin.
- **Bir takipçi çok yavaş.** Ayarlarda "In parallel windows" seçeneğini seçin: Chrome arka plan sekmelerini yavaşlatır.

## Testler
`tests/e2e.mjs`, sahte bir sohbet sayfasına (`tests/mock.html`) karşı 206 otomatik denetim çalıştırır. Testler gerçek sohbet sitelerini veya gerçek GitHub API'sini kullanmaz.

## Lisans
MIT. © 2026 Episode Lab. Site: https://episode-lab.github.io

> **Çeviri hakkında.** Bu sayfa bir yapay zekâ modeli tarafından çevrilmiştir ve hata içerebilir. Bir hata fark ederseniz epiai.lab@gmail.com adresine yazın veya [GitHub'da bir kayıt açın](https://github.com/Episode-lab/Multi-LLM-Chat-Hub/issues) ve hatanın yerini belirtin.
