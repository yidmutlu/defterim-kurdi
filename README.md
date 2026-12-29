# Defterim Kurmancî

Diyarbekir, Mêrdîn ve Wan yolculuğuyla Kurmancî öğreten küçük uygulama. Adres: https://yidmutlu.github.io/defterim-kurdi/

## Uzun ömür için bilinmesi gerekenler

- **Kelimeler ve ilerleme** telefonda ve (senkron açıksa) gizli `defterim-kurdi-data` deposunda durur. Her senkron orada ayrı bir gün olarak saklanır.
- **GitHub kullanıcı adını değiştirme.** Uygulamanın adresi değişir, telefon kayıtlı veriyi yeni adreste göremez. Değişecekse önce senkron yap ve ayarlardan bir yedek dosyası al.
- **Token** süresi dolunca senkron durur, uygulama bunu söyler. Yeni token yapıştırılınca kaldığı yerden sürer, veri kaybolmaz.
- İnternet ya da GitHub olmasa da kurulu uygulama çalışır.

## Bakım

Elle yazılan her şey `src/` içindedir, gerisi üretilir. Gerekenler: Node, git, ffmpeg. Fransızca uygulama yan klasörde ya da masaüstünde olmalı (`defterim`), başka yerdeyse yolu `DEFTERIM` ortam değişkenine yazılır.

1. Metni düzelt: `src/course.js`, `src/lessons.js`, `src/words.txt`. **Sırayı bozma:** ilerleme sıraya göre kayıtlıdır. Yerinde düzelt, yeniyi sona ekle.
2. `src/version.json` içindeki sayıyı bir artır.
3. `node build.mjs`, `node check.mjs`, `node voices.mjs`, sonra bir kez daha `node build.mjs`
4. Yayınlamadan hemen önce `node check.mjs publish`, sonra commit ve push.

Fransızca uygulamanın yeniliklerini almak: `node build.mjs new`. Uymayan bir yer varsa durur ve söyler.
Denemeler (sessizdir): dersleri oynatan `test/play.js`, uzun yıllar için `node test/longlife.js .`, senkron için `node test/synctest.js .` (GitHub taklit edilir). Lisanslar: `LICENSES.txt` (ses ticari kullanıma kapalı).
