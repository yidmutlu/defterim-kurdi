// Defterim Kurmancî — the trip: Diyarbekir, Mêrdîn, Wan. All text written for this app; meanings are in Turkish.
// Each city:  # id|name|level|about    @ stop|goal    ? grammar tip (lines split by |)    = word|meaning|picture ; ...
//   S:line with one [gap]|meaning      > S:question|good answer      ## story|title  then  S|line|meaning  or  ?|question|right|wrong|wrong
window.TRIP = { cast: { M: 'Simbêl', I: 'Zozan', G: 'Xalo Hesen', Z: 'Berfîn', K: 'Baran', L: 'Gulê', P: 'Mehmûd', N: 'Mîro', R: 'Dapîra Zerê', C: 'Nazê', H: 'Mamoste Elî', T: 'Dengbêj Reşo' },
friends: {
M: `Kondüktör|Merheba! Kerem bikin!|Merhaba! Buyurun!`,
I: `Seninle yolculuk ediyor|Ez ji rêwîtiyê hez dikim.|Yolculuğu seviyorum.`,
L: `Zozan, Berfîn ve Mîro’nun annesi|Sê zarokên min hene.|Üç çocuğum var.`,
P: `Babaları, çaysız duramaz|Çayek, û her tişt baş e!|Bir çay, ve her şey yolunda!`,
Z: `Küçük kız kardeş|Ez biçûk im, lê her tiştî dizanim!|Küçüğüm ama her şeyi biliyorum!`,
N: `Küçük erkek kardeş, yerinde duramaz|Tu bi min re dilîzî?|Benimle oynar mısın?`,
K: `Diyarbakır’da öğrenci|Hûn bi xêr hatin Diyarbekirê!|Diyarbakır’a hoş geldiniz!`,
R: `Nine|Were vir, zarokê min.|Buraya gel yavrum.`,
G: `Fırıncı|Nanê min hîn germ e!|Ekmeğim hâlâ sıcak!`,
C: `Aşçı|Kî birçî ye?|Kim aç?`,
H: `Öğretmen|Baş guhdarî bikin û dîsa bêjin.|İyi dinleyin ve tekrar söyleyin.`,
T: `Dengbêj|Ez li her derê stranan dibêjim.|Her yerde şarkı söylerim.`,
B: `Xalo Hesen’in köpeği||`
},
cheers: { good: ['Aferîn!', 'Pir baş!', 'Destxweş!'], bad: ['Hindik ma!', 'Dîsa biceribîne!'], end: ['Aferîn!', 'Pir baş!', 'Destxweş!'] },
raw: [
`# diyarbekir|Diyarbekir|A1|İlk sözler, hal hatır
@ Merheba|Selam ver, adını söyle
? “-im, -sin, -dir” eki ayrı yazılır: {Ez Zozan **im**}, {navê min Baran **e**}.|Kelime sesli harfle bitiyorsa araya m ya da y girer: {Ez mamoste **me**}, {tu mamoste **yî**}, {ew mamoste **ye**}.|{Navê min}: benim adım. {Navê te}: senin adın.
= merheba|merhaba|👋 ; sibe bi xêr|günaydın|🌅 ; êvar baş|iyi akşamlar|🌆 ; şev baş|iyi geceler|🌙 ; spas|teşekkürler|🙏 ; erê|evet|👍 ; na|hayır|👎 ; ez|ben ; tu|sen ; nav|ad, isim
M:Merheba, navê [min] Simbêl e.|Merhaba, benim adım Simbêl.
I:Ez [Zozan] im.|Ben Zozan’ım.
K:Navê [te] çi ye?|Senin adın ne?
Z:Sibe bi [xêr], dayê!|Günaydın anne!
G:Tu bi xêr [hatî].|Hoş geldin.
L:Êvar [baş], cîran.|İyi akşamlar komşu.
R:Şev baş, [keça] min.|İyi geceler kızım.
P:[Spas], tu pir baş î.|Teşekkürler, çok iyisin.
T:Tu ji [ku] yî?|Nerelisin?
K:Ez ji [Diyarbekirê] me.|Diyarbakırlıyım.
> K:Navê te çi ye?|Navê min Zozan e.
> T:Tu ji ku yî?|Ez ji Diyarbekirê me.
@ Tu çawa yî?|Hal hatır sor
? {Tu çawa yî?} nasılsın demek. Bazı yerlerde {çer} ya da {çito} da duyarsın, {pir} yerine de {zehf}. Anlamları aynı.|{Tu çi dikî?} ne yapıyorsun demek.|Olumsuzu {ne} ile kurulur: {Ez **ne** baş im}, iyi değilim.
= baş|iyi|🙂 ; nexweş|hasta|🤒 ; westiyayî|yorgun|😴 ; kêfxweş|mutlu|😊 ; birçî|aç|🍽️ ; tî|susuz|🥤 ; xweş|hoş, güzel ; pir|çok ; hinekî|biraz ; çawa|nasıl
I:Tu [çawa] yî?|Nasılsın?
K:Ez [baş] im, spas.|İyiyim, teşekkürler.
G:Tu [çi] dikî?|Ne yapıyorsun?
R:Ez hinekî [westiyayî] me.|Biraz yorgunum.
L:[Zarok] çawa ne?|Çocuklar nasıl?
Z:Ez pir [birçî] me, dayê.|Çok açım anne.
N:Ez jî [tî] me.|Ben de susuzum.
P:Îro ez pir [kêfxweş] im.|Bugün çok mutluyum.
T:Bavê min [nexweş] e.|Babam hasta.
H:Hûn [hemû] baş in?|Hepiniz iyi misiniz?
> G:Tu çawa yî?|Ez baş im, spas.
> L:Tu birçî yî?|Erê, ez pir birçî me.
@ Çay û nan|Çay iste, ikram et
? “Bir” demek için kelimenin sonuna **-ek** gelir: {çay**ek**}, {nan**ek**}. “Bir çay istiyorum” derken: {Ez çay**ekê** dixwazim}.|{bi} ile, {bê} -siz: {bi şekir} şekerli, {bê şekir} şekersiz.|Fiil hep sonda durur, Türkçedeki gibi.
= çay|çay|🍵 ; av|su|💧 ; nan|ekmek|🫓 ; qehwe|kahve|☕ ; şekir|şeker|🍬 ; şîr|süt|🥛 ; mast|yoğurt|🥣 ; penîr|peynir|🧀 ; bê|-siz, olmadan ; û|ve
I:Ez [çayekê] dixwazim.|Bir çay istiyorum.
G:Tu çi [dixwazî]?|Ne istiyorsun?
K:[Aveke] sar bide min.|Bana soğuk bir su ver.
R:Ez çayê bê [şekir] vedixwim.|Çayı şekersiz içerim.
L:Kerem bike, [rûne].|Buyur, otur.
Z:Ez nan û [penîr] dixwim.|Ekmek ve peynir yiyorum.
N:Ez [şîr] vedixwim.|Süt içiyorum.
C:[Mast] pir xweş e.|Yoğurt çok güzel.
P:Qehwe [germ] e.|Kahve sıcak.
T:[Destê] te sax be.|Eline sağlık.
> G:Tu çi vedixwî?|Çayekê, bi şekir.
> C:Tu nan dixwî?|Na, spas, ez têr im.
@ Malbat|Aileni tanıt
? “Benim” kelimeden sonra gelir, kelime de küçük bir ek alır: erkekse **-ê**: {bav**ê** min}, kadınsa **-a**: {xwişk**a** min}, çoğulsa **-ên**: {zarok**ên** min}.|“Dê” biraz değişir: {diya min}, annem.|Var: {heye} (bir), {hene} (birden çok). Yok: {tune}.
= dê|anne|👩 ; bav|baba|👨 ; bira|erkek kardeş|👦 ; xwişk|kız kardeş|👧 ; dapîr|nine|👵 ; bapîr|dede|👴 ; mal|ev|🏠 ; zarok|çocuk|🧒 ; kur|oğul ; keç|kız
I:Ev [diya] min e.|Bu benim annem.
Z:[Bavê] min li mal e.|Babam evde.
K:Du [birayên] min hene.|İki erkek kardeşim var.
L:[Sê] zarokên min hene.|Üç çocuğum var.
N:Zozan [xwişka] min e.|Zozan benim kız kardeşim.
R:[Keça] min li Mêrdînê ye.|Kızım Mardin’de.
G:Çend zarokên te [hene]?|Kaç çocuğun var?
T:Kurê min [mezin] e.|Oğlum büyük.
P:Mala me [biçûk] e.|Evimiz küçük.
Z:[Dapîra] min pir baş e.|Ninem çok iyi.
> G:Zarokên te hene?|Erê, du zarokên min hene.
> R:Bavê te li ku ye?|Bavê min li mal e.
@ Li bazarê|Fiyat sor, alışveriş yap
? Fiyat sormak için: {Ev çend e?} Bu ne kadar?|{Bide min}: bana ver. Daha kibarı: {Ji kerema xwe}, lütfen.|Sayıdan sonra kelime değişmez: {deh lîre}, on lira.
= sêv|elma|🍎 ; hêk|yumurta|🥚 ; goşt|et|🥩 ; zebeş|karpuz|🍉 ; tirî|üzüm|🍇 ; pîvaz|soğan|🧅 ; pere|para|💵 ; buha|pahalı ; erzan|ucuz ; çend|kaç
K:Ev [çend] e?|Bu ne kadar?
G:Zebeş [deh] lîre ye.|Karpuz on lira.
I:Ew pir [buha] ye!|O çok pahalı!
G:Na, pir [erzan] e.|Hayır, çok ucuz.
L:Kîloyek [sêv] bide min.|Bana bir kilo elma ver.
R:Ez hêkan [dixwazim].|Yumurta istiyorum.
P:Perê min [tune] ye.|Param yok.
N:Ez [tirî] dixwim.|Üzüm yiyorum.
C:Ev goşt [teze] ye.|Bu et taze.
L:Zebeşê Diyarbekirê [mezin] e.|Diyarbakır karpuzu büyüktür.
> K:Zebeş çend e?|Deh lîre ye.
> G:Tu çi dixwazî?|Kîloyek sêv bide min.
@ Li ku ye?|Eşyaların yerini sor
? {li ku}: nerede. {li ser}: üstünde, {li bin}: altında. “İçinde” iki parçadır: {di çente de}, çantanın içinde.|Yer söylerken kelimenin sonu değişir: {mase}, {li ser mas**ê**}.|{Were vir}: buraya gel. {Here wir}: oraya git.
= mifte|anahtar|🔑 ; telefon|telefon|📱 ; kursî|sandalye|🪑 ; çente|çanta|👜 ; derî|kapı|🚪 ; mase|masa ; li ser|üstünde ; li bin|altında ; li vir|burada ; li wir|orada
K:Mifte li [ku] ye?|Anahtar nerede?
P:Mifte li [ser] masê ye.|Anahtar masanın üstünde.
M:Pisîk li [bin] kursiyê ye.|Kedi sandalyenin altında.
I:[Telefona] min li ku ye?|Telefonum nerede?
Z:Telefon di [çente] de ye.|Telefon çantanın içinde.
L:Derî [vekirî] ye.|Kapı açık.
N:Derî [bigire]!|Kapıyı kapat!
R:[Were] vir, kurê min.|Buraya gel oğlum.
G:Otobus li [wir] ye.|Otobüs orada.
T:Ez li [vir] im.|Ben buradayım.
> K:Telefona min li ku ye?|Li ser masê ye.
> R:Tu li ku yî?|Ez li vir im.
## story|Pisîk û nan
G|Merheba Zozan! Tu çi dixwazî?|Merhaba Zozan! Ne istiyorsun?
I|Merheba Xalo Hesen. Ez çayekê û nanekî dixwazim.|Merhaba Hasan dayı. Bir çay ve bir ekmek istiyorum.
G|Kerem bike. Nan li ser masê ye.|Buyur. Ekmek masanın üstünde.
?|Zozan çi dixwaze?|çay û nan|av û sêv|qehwe û şîr
I|Spas. Telefona min li ku ye?|Teşekkürler. Telefonum nerede?
G|Telefona te di çente de ye.|Telefonun çantanın içinde.
I|Erê, rast e. Lê nanê min li ku ye?|Evet, doğru. Ama ekmeğim nerede?
?|Telefon li ku ye?|di çente de|li ser masê|li bin kursiyê
G|Ez nizanim. Ne li ser masê ye!|Bilmiyorum. Masanın üstünde değil!
I|Binêre, li bin masê! Pisîkek heye!|Bak, masanın altında! Bir kedi var!
M|Merheba. Navê min Simbêl e.|Merhaba. Benim adım Simbêl.
I|Simbêl, nanê min li ba te ye?|Simbêl, ekmeğim sende mi?
M|Erê… Ez pir birçî bûm!|Evet… Çok açtım!
G|Xem nake. Kerem bike, nanekî din.|Dert değil. Buyur, bir ekmek daha.
?|Nan li ba kê ye?|li ba Simbêl|li ba Baran|li ba dapîrê
## story2|Mêvan hatin
L|Kerem bikin, hûn bi xêr hatin!|Buyurun, hoş geldiniz!
R|Xêr bibînî, keça min. Tu çawa yî?|Hayır göresin kızım. Nasılsın?
L|Ez baş im, spas. Tu çawa yî, dapîrê?|İyiyim, teşekkürler. Sen nasılsın nine?
R|Ez hinekî westiyayî me.|Biraz yorgunum.
?|Dapîr çawa ye?|westiyayî ye|nexweş e|birçî ye
P|Rûne, dayê. Tu çayê vedixwî?|Otur anne. Çay içer misin?
R|Erê, lê bê şekir.|Evet, ama şekersiz.
?|Dapîr çayê çawa vedixwe?|bê şekir|bi şekir|bi şîr
N|Dapîrê, ez jî li vir im!|Nine, ben de buradayım!
R|Were vir, kurê min. Tu çend salî yî?|Buraya gel oğlum. Kaç yaşındasın?
N|Ez heft salî me.|Yedi yaşındayım.
?|Mîro çend salî ye?|heft|pênc|deh
R|Maşallah! Destê te sax be, keça min. Çay pir xweş e.|Maşallah! Eline sağlık kızım. Çay çok güzel.
## radio|Radyoya Garê
M|Sibe bi xêr! Ez Simbêl im.|Günaydın! Ben Simbêl.
M|Îro Xalo Hesen li bazarê ye.|Bugün Hasan dayı çarşıda.
?|Xalo Hesen li ku ye?|li bazarê|li mal|li gund
M|Ew sê kîlo sêv û zebeşekî mezin dikire.|Üç kilo elma ve büyük bir karpuz alıyor.
?|Ew çend kîlo sêv dikire?|sê|du|deh
M|Lê perê wî li mal e!|Ama parası evde!
M|Zozan dibêje: Xem nake, ez ê bidim.|Zozan diyor ki: Dert etme, ben vereceğim.
?|Kî pere dide?|Zozan|Baran|Simbêl
M|Bi xatirê we!|Hoşça kalın!`,
`# merdin|Mêrdîn|A1|Köy ziyareti, vatandaşı dinleme
@ Mêvanî|Misafir ol, misafir ağırla
? Birden çok kişiye ya da saygıyla konuşurken {hûn} ve **-in**: {Kerem bik**in**}, {rûn**in**}, {wer**in**}.|Tek kişiye: {kerem bike}, {rûne}, {were}.|Giden {bi xatirê te} ya da {bi xatirê we} der, kalan {oxir be} der.
= mêvan|misafir ; gund|köy|🏘️ ; cîran|komşu ; xwarin|yemek|🍲 ; kerem bike|buyur ; rûne|otur|🪑 ; were|gel ; bi xatirê te|hoşça kal|👋 ; ser çavan|başım gözüm üstüne ; têr|tok
L:Kerem bikin, [rûnin].|Buyurun, oturun.
G:Hûn bi xêr [hatin].|Hoş geldiniz.
I:[Xwarin] pir xweş bû.|Yemek çok güzeldi.
K:[Destê] we sax be.|Elinize sağlık.
R:[Dîsa] werin.|Yine gelin.
P:Em [mêvanên] we ne.|Biz sizin misafiriniziz.
L:Hinekî din [bixwe].|Biraz daha ye.
I:Na, ez [têr] bûm.|Hayır, doydum.
T:Bi [xatirê] we.|Hoşça kalın.
R:[Oxir] be, kurê min.|Uğurlar olsun oğlum.
> L:Hinekî din bixwe.|Na, spas, ez têr bûm.
> R:Dîsa werin.|Ser çavan, em ê werin.
@ Hejmar û saet|Say, saati sor
? Saat sorarken: {Saet çend e?}|“Saat sekizde” derken: {di saet heşt**an** **de**}.|{îro} bugün, {sibê} yarın, {duh} dün.
= yek|bir ; du|iki ; sê|üç ; çar|dört ; pênc|beş ; şeş|altı ; heft|yedi ; heşt|sekiz ; neh|dokuz ; deh|on
K:Saet [çend] e?|Saat kaç?
H:Saet [sisê] ye.|Saat üç.
I:Otobus di saet [heştan] de tê.|Otobüs saat sekizde geliyor.
Z:Ez [şeş] salî me.|Altı yaşındayım.
R:[Pênc] neviyên min hene.|Beş torunum var.
G:[Deh] nan bide min.|Bana on ekmek ver.
L:Em [îro] li mal in.|Bugün evdeyiz.
P:Ez [sibê] têm.|Yarın geliyorum.
N:Dibistan [duşemê] dest pê dike.|Okul pazartesi başlıyor.
T:Çar [roj] derbas bûn.|Dört gün geçti.
> K:Saet çend e?|Saet deh e.
> R:Tu kengî têyî?|Ez sibê têm.
@ Rê û cih|Yol sor, yer tarif et
? {Tu bi ku ve diçî?} Nereye gidiyorsun?|{Ez diçim}: gidiyorum. {Ez têm}: geliyorum.|{rast} hem “sağ” hem “doğru” demek, {çep} sol.
= rê|yol|🛣️ ; bajar|şehir|🏙️ ; çem|nehir|🏞️ ; çiya|dağ|⛰️ ; dibistan|okul|🏫 ; nexweşxane|hastane|🏥 ; rast|sağ, doğru ; çep|sol ; nêzîk|yakın ; dûr|uzak
K:Tu bi ku ve [diçî]?|Nereye gidiyorsun?
I:Ez diçim [gund].|Köye gidiyorum.
G:Rê pir [xirab] e.|Yol çok bozuk.
L:Nexweşxane [nêzîk] e.|Hastane yakın.
T:Gundê me [dûr] e.|Köyümüz uzak.
H:Dibistan li [rastê] ye.|Okul sağda.
M:Li [çepê] bizivire.|Sola dön.
P:Rasterast [here].|Dümdüz git.
R:Çem pir [kûr] e.|Nehir çok derin.
Z:Çiya pir [bilind] e.|Dağ çok yüksek.
> K:Tu bi ku ve diçî?|Ez diçim nexweşxaneyê.
> T:Gundê we dûr e?|Na, pir nêzîk e.
@ Derdê te çi ye?|Vatandaşı dinle, yardım et
? {Derdê te çi ye?} samimi, {Hûn çi dixwazin?} daha resmî.|{Min fêm kir}: anladım. {Min fêm nekir}: anlamadım.|{Hêdî bêje}: yavaş söyle. İşini çok kolaylaştırır.
= alîkarî|yardım|🤝 ; kaxez|kâğıt|📄 ; binivîse|yaz|✍️ ; guh bide|dinle|👂 ; derd|dert ; kar|iş ; pirsgirêk|sorun ; mixtar|muhtar ; qeymeqam|kaymakam ; bêje|söyle
H:Derdê te [çi] ye?|Derdin ne?
I:Ez dikarim [alîkariya] te bikim.|Sana yardım edebilirim.
G:Ava gundê me [tune] ye.|Köyümüzün suyu yok.
T:Ez li [kar] digerim.|İş arıyorum.
H:Ji kerema xwe [hêdî] bêje.|Lütfen yavaş söyle.
K:Ez hinekî kurmancî [dizanim].|Biraz Kurmancî biliyorum.
I:Min [fêm] nekir.|Anlamadım.
P:Navê xwe li vir [binivîse].|Adını buraya yaz.
L:Ev [pirsgirêk] kevn e.|Bu sorun eski.
H:Em ê lê [binêrin].|Ona bakacağız.
> H:Derdê te çi ye?|Rêya gundê me xirab e.
> K:Tu kurmancî dizanî?|Erê, hinekî dizanim.
@ Tenduristî|Hastalığı sor, geçmiş olsun de
? “Ağrıyor” sona gelir: {Serê min diêşe}, başım ağrıyor. {Zikê min diêşe}, karnım ağrıyor.|{Kuderê te diêşe?} Neren ağrıyor?|{Bila derbasî be}: geçmiş olsun.
= çav|göz|👁️ ; dest|el|✋ ; dil|kalp|❤️ ; diran|diş|🦷 ; derman|ilaç|💊 ; bijîşk|doktor|🩺 ; ser|baş (vücut) ; zik|karın ; pişt|sırt ; êş|ağrı
R:Serê min [diêşe].|Başım ağrıyor.
L:Kurê min [nexweş] e.|Oğlum hasta.
K:[Kengî] dest pê kir?|Ne zaman başladı?
N:[Zikê] min diêşe.|Karnım ağrıyor.
L:Here ba [bijîşk].|Doktora git.
P:Te [derman] xwar?|İlaç içtin mi?
R:Ez îro [baştir] im.|Bugün daha iyiyim.
I:Bila [derbasî] be.|Geçmiş olsun.
T:[Pişta] min diêşe.|Sırtım ağrıyor.
C:Pir [avê] vexwe.|Çok su iç.
> L:Kuderê te diêşe?|Serê min diêşe.
> R:Ez nexweş im.|Bila derbasî be.
@ Şîn û şahî|Taziyede ve düğünde söylenenler
? Taziyede: {Serê we sax be.} Ardından: {Xwedê rehma xwe lê bike.}|Kutlarken sona **pîroz be** gelir: {Dawet pîroz be}, {cejna we pîroz be}.|Teşekkür yerine çok söylenen: {Xwedê ji te razî be.}
= dawet|düğün|💒 ; cejn|bayram|🎉 ; bûk|gelin|👰 ; zava|damat|🤵 ; dua|dua|🤲 ; şîn|yas, taziye ; pîroz|kutlu ; Xwedê|Allah ; stran|şarkı ; xem|dert, üzüntü
H:Serê we [sax] be.|Başınız sağ olsun.
R:Xwedê [rehma] xwe lê bike.|Allah rahmet eylesin.
I:Dawet [pîroz] be.|Düğün kutlu olsun.
L:[Cejna] we pîroz be.|Bayramınız kutlu olsun.
G:[Bûk] û zava li wir in.|Gelin ve damat orada.
T:Ez li dawetê [stranan] dibêjim.|Düğünde şarkı söylüyorum.
P:[Xwedê] ji te razî be.|Allah senden razı olsun.
K:Em ji bo [sersaxiyê] hatin.|Başsağlığı için geldik.
Z:Dawet pir [xweş] bû.|Düğün çok güzeldi.
C:Xem [neke].|Üzülme.
> R:Em îro li şînê ne.|Serê we sax be.
> L:Cejna te pîroz be!|Ya te jî pîroz be!
## story|Rêya gund
I|Selamun eleykum!|Selamün aleyküm!
G|Eleykum selam, kerem bikin!|Aleyküm selam, buyurun!
I|Halê we çawa ye?|Haliniz nasıl?
G|Em baş in, lê rêya gund xirab e.|İyiyiz, ama köyün yolu bozuk.
?|Pirsgirêk çi ye?|rêya gund|ava gund|dibistan
I|Kengî xirab bû?|Ne zaman bozuldu?
G|Di zivistanê de. Otobus nayê gund.|Kışın. Otobüs köye gelmiyor.
?|Çi nayê gund?|otobus|av|bijîşk
I|Zarok çawa diçin dibistanê?|Çocuklar okula nasıl gidiyor?
G|Ew dimeşin. Dibistan dûr e.|Yürüyorlar. Okul uzak.
?|Zarok çawa diçin dibistanê?|dimeşin|bi otobusê|bi hespan
I|Min fêm kir. Ez ê binivîsim û lê binêrim.|Anladım. Yazacağım ve ilgileneceğim.
G|Xwedê ji te razî be! Çayek?|Allah senden razı olsun! Bir çay?
I|Ser çavan!|Başım gözüm üstüne!
## story2|Dapîr nexweş e
L|Dapîrê, tu çawa yî?|Nine, nasılsın?
R|Ez ne baş im. Serê min diêşe.|İyi değilim. Başım ağrıyor.
?|Kuderê dapîrê diêşe?|serê wê|zikê wê|pişta wê
Z|Te derman xwar, dapîrê?|İlaç içtin mi nine?
R|Na, dermanê min tune ye.|Hayır, ilacım yok.
L|Nexweşxane nêzîk e. Em herin.|Hastane yakın. Gidelim.
?|Nexweşxane çawa ye?|nêzîk e|dûr e|girtî ye
P|Were, dayê. Destê xwe bide min.|Gel anne. Elini bana ver.
R|Ez niha baştir im. Spas, zarokên min.|Şimdi daha iyiyim. Teşekkürler çocuklarım.
N|Bila derbasî be, dapîrê!|Geçmiş olsun nine!
?|Dapîr niha çawa ye?|baştir e|westiyayî ye|birçî ye
## radio|Radyoya Garê
M|Merheba! Îro li Mêrdînê dawet heye.|Merhaba! Bugün Mardin’de düğün var.
?|Îro li Mêrdînê çi heye?|dawet|cejn|şîn
M|Dawet di saet heftan de dest pê dike.|Düğün saat yedide başlıyor.
?|Dawet kengî dest pê dike?|di heftan de|di çaran de|di dehan de
M|Dengbêj Reşo stranan dibêje û Nazê xwarinê çêdike.|Dengbêj Reşo şarkı söylüyor, Nazê yemek yapıyor.
?|Kî xwarinê çêdike?|Nazê|Reşo|Zozan
M|Ez jî têm, ji ber ku xwarin heye!|Ben de geliyorum, çünkü yemek var!`,
`# wan|Wan|A2|Dün, yarın ve koyu sohbet
@ Duh|Nereye gittin, ne zaman geldin
? Gitmek, gelmek, kalmak gibi fiillerde geçmiş zaman kolay: {ez çû**m**}, {tu çû**yî**}, {ew çû}, {em çû**n**}.|Olumsuzu başa “ne-” alır: {hat}, {**ne**hat}.|{bûm} idim, {bû} idi: {Zivistan sar bû}.
= zivistan|kış|❄️ ; bihar|ilkbahar|🌸 ; havîn|yaz mevsimi|☀️ ; payîz|sonbahar|🍂 ; berf|kar|🌨️ ; duh|dün ; îro|bugün ; par|geçen yıl ; çûm|gittim ; hatim|geldim
K:Ez duh [çûm] Wanê.|Dün Van’a gittim.
I:Tu kengî [hatî]?|Ne zaman geldin?
R:Duh berf [barî].|Dün kar yağdı.
L:Em [par] li vir bûn.|Geçen yıl buradaydık.
T:Zivistan pir [sar] bû.|Kış çok soğuktu.
Z:Ez li mal [mam].|Evde kaldım.
G:Otobus [nehat].|Otobüs gelmedi.
P:Ez [zû] rabûm.|Erken kalktım.
N:Em li ber golê [rûniştin].|Gölün kenarında oturduk.
H:Dersa me [qediya].|Dersimiz bitti.
> K:Tu duh çûyî ku?|Ez çûm Wanê.
> I:Tu kengî hatî?|Ez îro hatim.
@ Min got|Ne dedin, ne yaptın
? Bir şey yaptığın fiillerde geçmişte {ez} değil {min} dersin: {**Min** got}, {**min** xwar}, {**min** dît}.|{te} sen, {wî} o (erkek), {wê} o (kadın), {me} biz, {we} siz.|Fiil yapılana uyar: {Min tu dît**î**}, seni gördüm.
= got|dedi ; dît|gördü|👀 ; kir|yaptı ; xwar|yedi|🍽️ ; kirî|satın aldı|🛒 ; nivîsî|yazdı|✍️ ; min|ben (geçmişte) ; te|sen (geçmişte) ; me|biz (geçmişte) ; we|siz (geçmişte)
I:Min [got] na.|Hayır dedim.
K:Te [çi] got?|Ne dedin?
R:Min tu li bazarê [dîtî].|Seni çarşıda gördüm.
G:Wî nan [xwar].|O ekmek yedi.
L:Wê çay [çêkir].|O çay yaptı.
N:[Kî] ev kir?|Bunu kim yaptı?
P:Me zebeşek [kirî].|Bir karpuz aldık.
T:Min ev stran [nivîsî].|Bu şarkıyı ben yazdım.
H:We ders [xwend]?|Ders çalıştınız mı?
Z:Min tu [nedîtî].|Seni görmedim.
> K:Te çi kirî?|Min zebeşek kirî.
> H:Te nan xwar?|Erê, min xwar.
@ Sibê|Plan yap, söz ver
? Gelecek zaman **ê** ile kurulur: {Ez **ê** bêm}, geleceğim. {Tu **yê** bêyî}, geleceksin.|{Divê}: gerek. {Divê ez herim}, gitmem gerek.|İstemekten sonra fiil “bi-” alır: {Ez dixwazim **bi**lîzim}.
= sibê|yarın ; paşê|sonra ; niha|şimdi ; zû|erken ; dereng|geç ; hefte|hafta ; meh|ay|🌙 ; sal|yıl ; divê|gerek ; belkî|belki
I:Ez ê sibê [bêm].|Yarın geleceğim.
K:Em ê paşê [biaxivin].|Sonra konuşacağız.
H:Divê ez [niha] herim.|Şimdi gitmem gerek.
L:Tu yê [kengî] bêyî?|Ne zaman geleceksin?
P:Belkî baran [bibare].|Belki yağmur yağar.
R:Zû were, [dereng] nemîne.|Erken gel, geç kalma.
G:Ez ê nan [çêkim].|Ekmek yapacağım.
Z:Ez dixwazim [bilîzim].|Oynamak istiyorum.
T:Hefteya [bê] dawet heye.|Gelecek hafta düğün var.
N:Em ê [herin] golê.|Göle gideceğiz.
> L:Tu yê kengî bêyî?|Ez ê sibê bêm.
> P:Tu dixwazî çi bikî?|Ez dixwazim herim golê.
@ Zevî û heywan|Tarladan, hayvandan konuş
? “Kaç ineğiniz var?” sorusu köyde sohbet açar: {Çend çêlekên we hene?}|{îsal} bu yıl, {par} geçen yıl.|Sevmek {ji} ister: {Ez **ji** hespan hez dikim}.
= zevî|tarla|🌾 ; pez|koyun|🐑 ; çêlek|inek|🐄 ; hesp|at|🐴 ; mirîşk|tavuk|🐔 ; kûçik|köpek|🐕 ; pisîk|kedi|🐈 ; dar|ağaç|🌳 ; baran|yağmur|🌧️ ; genim|buğday
G:Genimê me îsal [baş] e.|Buğdayımız bu yıl iyi.
R:Çend [çêlekên] we hene?|Kaç ineğiniz var?
T:Pez li [çiyê] ye.|Koyunlar dağda.
P:Îsal baran [kêm] bû.|Bu yıl yağmur azdı.
L:Mirîşkan [hêk] kirin.|Tavuklar yumurtladı.
N:[Kûçikê] me pir mezin e.|Köpeğimiz çok büyük.
K:Av digihîje [zeviyê]?|Su tarlaya ulaşıyor mu?
Z:Ez ji [hespan] hez dikim.|Atları seviyorum.
C:Pisîka Wanê [spî] ye.|Van kedisi beyazdır.
H:Di bin [darê] de rûne.|Ağacın altında otur.
> R:Çend pezên we hene?|Bîst pezên me hene.
> P:Genimê we çawa ye?|Îsal baş e.
@ Ez difikirim|Fikrini söyle
? {Ez difikirim ku}: diye düşünüyorum. {Ez difikirim ku rast e}, bence doğru.|{ji ber ku} çünkü, {lê} ama, {heke} eğer, {jî} de, da.|Bilmiyorum: {Ez nizanim}. İstemiyorum: {Ez naxwazim}.
= hez dikim|seviyorum|❤️ ; dizanim|biliyorum ; difikirim|düşünüyorum|💭 ; bawer dikim|inanıyorum ; dixwazim|istiyorum ; dikarim|yapabilirim|💪 ; ji ber ku|çünkü ; lê|ama ; heke|eğer ; jî|de, da
I:Ez ji te [hez] dikim.|Seni seviyorum.
T:Ez ji [stranan] hez dikim.|Şarkıları seviyorum.
K:Ez [difikirim] ku rast e.|Doğru olduğunu düşünüyorum.
H:Tu [rast] dibêjî.|Doğru söylüyorsun.
P:Ez [nizanim].|Bilmiyorum.
L:Heke tu bixwazî, [were].|İstersen gel.
G:Ez nayêm, ji ber ku [karê] min heye.|Gelmiyorum, çünkü işim var.
Z:Ez jî dixwazim, [lê] ez westiyayî me.|Ben de istiyorum, ama yorgunum.
R:Ez ji te [bawer] dikim.|Sana inanıyorum.
M:Ez [dikarim] alîkariyê bikim.|Yardım edebilirim.
> T:Tu ji stranan hez dikî?|Erê, ez pir hez dikim.
> K:Tu çi difikirî?|Ez difikirim ku tu rast dibêjî.
@ Civîn|Toplantıda halkla konuş
? {Em} ile konuşmak yakınlık kurar: {Em ê bi hev re bikin}, birlikte yapacağız.|{Ez soz didim te}: sana söz veriyorum. Tutabileceğin şey için söyle.|{Xwedê quwetê bide we}: kolay gelsin.
= civîn|toplantı|👥 ; pirs|soru|❓ ; bersiv|cevap|💬 ; dewlet|devlet|🏛️ ; xizmet|hizmet ; gel|halk ; biryar|karar ; soz|söz, vaat ; bi hev re|birlikte ; xebat|çalışma
H:Em ji bo [xizmetê] li vir in.|Hizmet için buradayız.
I:[Kî] dixwaze biaxive?|Kim konuşmak istiyor?
K:Ez [soz] didim te.|Sana söz veriyorum.
P:Civîn di saet [dehan] de ye.|Toplantı saat onda.
L:Em ê bi [hev] re bikin.|Birlikte yapacağız.
G:Em li benda [bersivê] ne.|Cevap bekliyoruz.
H:Ev [biryar] baş e.|Bu karar iyi.
T:Deriyê min [vekirî] ye.|Kapım açık.
R:Xwedê [quwetê] bide we.|Allah size kuvvet versin.
I:[Pirsên] we hene?|Sorularınız var mı?
> P:Civîn kengî ye?|Di saet dehan de ye.
> G:Em li benda bersivê ne.|Ez ê sibê bersivê bidim.
## story|Rojek li Wanê
R|Baran, tu duh li ku bûyî?|Baran, dün neredeydin?
K|Ez çûm Wanê, dapîrê.|Van’a gittim nine.
R|Te li wir çi kir?|Orada ne yaptın?
K|Ez li ber golê rûniştim û min çay vexwar.|Gölün kenarında oturdum ve çay içtim.
?|Baran li ku rûnişt?|li ber golê|li mal|li bazarê
R|Te pisîka Wanê dît?|Van kedisini gördün mü?
K|Erê! Çavekî wê şîn e, yek jî zer e.|Evet! Bir gözü mavi, biri de sarı.
?|Baran çi dît?|pisîk|hesp|çêlek
M|Ez jî pisîk im, lê kes li min nanêre!|Ben de kediyim, ama kimse bana bakmıyor!
R|Tu jî pir xweşik î, Simbêl.|Sen de çok güzelsin Simbêl.
K|Sibê em ê bi hev re herin.|Yarın birlikte gideceğiz.
M|Bi rastî? Ez ê zû rabim!|Gerçekten mi? Erken kalkacağım!
?|Ew ê kengî herin?|sibê|îro|hefteya bê
## story2|Civîna gund
H|Hûn hemû bi xêr hatin. Kî dixwaze biaxive?|Hepiniz hoş geldiniz. Kim konuşmak istiyor?
G|Ez. Îsal baran kêm bû. Av nagihîje zeviyan.|Ben. Bu yıl yağmur azdı. Su tarlalara ulaşmıyor.
?|Pirsgirêka Xalo Hesen çi ye?|av|rê|dibistan
H|Çend mal bê av in?|Kaç ev susuz?
G|Bîst mal.|Yirmi ev.
?|Çend mal bê av in?|bîst|deh|sî
L|Ez dixwazim ji bo dibistanê jî biaxivim. Mamoste tune ye.|Okul için de konuşmak istiyorum. Öğretmen yok.
H|Min her du jî nivîsîn. Ez ê hefteya bê bersivê bidim.|İkisini de yazdım. Gelecek hafta cevap vereceğim.
T|Soz e?|Söz mü?
H|Soz e. Deriyê min vekirî ye.|Söz. Kapım açık.
?|Bersiv kengî tê?|hefteya bê|sibê|îro
R|Xwedê ji we razî be. Niha werin, çay germ e!|Allah sizden razı olsun. Şimdi gelin, çay sıcak!
## radio|Radyoya Garê
M|Êvar baş! Ev rêwîtiya me ya dawî ye.|İyi akşamlar! Bu son yolculuğumuz.
M|Duh li Wanê berf barî û rê girtî bû.|Dün Van’da kar yağdı ve yol kapandı.
?|Rê çima girtî bû?|berf barî|baran barî|otobus nehat
M|Rêwî li garê man. Nazê ji wan re çay û nan anî.|Yolcular garda kaldı. Nazê onlara çay ve ekmek getirdi.
?|Nazê çi anî?|çay û nan|av û sêv|goşt û mast
M|Dengbêj Reşo stran got, kes negot “ez westiyayî me”.|Dengbêj Reşo şarkı söyledi, kimse “yorgunum” demedi.
M|Hûn jî her roj hinekî biaxivin. Bi xatirê we!|Siz de her gün biraz konuşun. Hoşça kalın!
?|Simbêl çi dibêje?|her roj biaxivin|zû razên|pir çay vexwin`
] };
