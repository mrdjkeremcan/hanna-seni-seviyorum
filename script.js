// =========================================================================
// EASY CUSTOMIZATION CONFIG (Buradan tarih, şehir, fotoğraf ve notları düzenle)
// =========================================================================
const CONFIG = {
    loveStart: new Date(2025, 9, 7, 0, 0, 0),      // 7 Ekim 2025 (Ay 0'dan başlar: 9 = Ekim)
    reunionDate: new Date(2027, 1, 14, 0, 0, 0),   // Bir sonraki buluşma tarihi (İstersen null yapabilirsin)
    cityA: { en: "🇹🇷 Antalya, Turkey", tr: "🇹🇷 Antalya, Türkiye" },
    cityB: { en: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Glasgow, Scotland", tr: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Glasgow, İskoçya" },
    distanceKm: 3353,                              // Antalya ↔ Glasgow gerçek mesafe (km)
    voiceFile: "voice.mp3",                        // Klasöre voice.mp3 koyduğunda otomatik çalar

    // Polaroid Fotoğrafları (10 Anı — Her biri EN & TR başlık ve arka yüz notu ile)
    memories: [
        {
            photo: "photos/memory1.jpg",
            emoji: "🖤",
            gradient: "linear-gradient(135deg, #2d1b3d, #e11d48)",
            date: { en: "Memory #1", tr: "Anı #1" },
            caption: { en: "Night Out With You", tr: "Seninle Gece Gezmesi" },
            note: {
                en: "Matching in black, shining brighter than the whole night. Every evening with you feels like magic.",
                tr: "Siyahlar içinde, bütün geceden daha çok parlıyoruz. Seninle her akşam bir büyü gibi."
            }
        },
        {
            photo: "photos/memory2.jpg",
            emoji: "☁️",
            gradient: "linear-gradient(135deg, #60a5fa, #f472b6)",
            date: { en: "Memory #2", tr: "Anı #2" },
            caption: { en: "Blue Skies & Silly Smiles", tr: "Mavi Gökyüzü & Tatlılık" },
            note: {
                en: "Even under the bluest sky, my favorite view is still your playful face right next to mine.",
                tr: "En mavi gökyüzünün altında bile en sevdiğim manzara hâlâ yanımdaki o tatlı yüzün."
            }
        },
        {
            photo: "photos/memory3.jpg",
            emoji: "🌅",
            gradient: "linear-gradient(135deg, #fb923c, #f43f5e)",
            date: { en: "Memory #3", tr: "Anı #3" },
            caption: { en: "Golden Hour Hugs", tr: "Gün Batımı Sarılması" },
            note: {
                en: "Wrapped in your arms under the warm sun — this is what home feels like to me.",
                tr: "Sıcak güneşin altında kollarının arasında olmak — benim için ev tam olarak bu."
            }
        },
        {
            photo: "photos/memory4.jpg",
            emoji: "🥂",
            gradient: "linear-gradient(135deg, #f59e0b, #be123c)",
            date: { en: "Memory #4", tr: "Anı #4" },
            caption: { en: "Our Favorite Date Night", tr: "En Güzel Akşamımız" },
            note: {
                en: "Warm lights, good drinks, and the prettiest girl in the room leaning right into me.",
                tr: "Sıcak ışıklar, güzel içecekler ve ortamdaki en güzel kız tam yanı başımda."
            }
        },
        {
            photo: "photos/memory5.jpg",
            emoji: "💋",
            gradient: "linear-gradient(135deg, #fb7185, #f43f5e)",
            date: { en: "Memory #5", tr: "Anı #5" },
            caption: { en: "My Cutest Kiss", tr: "En Tatlı Öpücüğüm" },
            note: {
                en: "Even a quick Burger King stop turns into my favorite memory when it's with you, my queen.",
                tr: "Seninle olunca sıradan bir Burger King molası bile en sevdiğim anıya dönüşüyor kraliçem."
            }
        },
        {
            photo: "photos/memory6.jpg",
            emoji: "☀️",
            gradient: "linear-gradient(135deg, #38bdf8, #fb7185)",
            date: { en: "Memory #6", tr: "Anı #6" },
            caption: { en: "Sunny & Playful", tr: "Güneşli & Şımarık" },
            note: {
                en: "I love how we can just be goofy, happy, and completely ourselves together.",
                tr: "Birlikte bu kadar eğlenceli, mutlu ve tamamen kendimiz olabilmemizi çok seviyorum."
            }
        },
        {
            photo: "photos/memory7.jpg",
            emoji: "😘",
            gradient: "linear-gradient(135deg, #4c1d95, #ec4899)",
            date: { en: "Memory #7", tr: "Anı #7" },
            caption: { en: "A Kiss on Your Cheek", tr: "Yanağına Bir Öpücük" },
            note: {
                en: "If I could freeze one moment forever, it would be kissing your cheek and never letting go.",
                tr: "Tek bir anı sonsuza kadar dondurabilseydim, yanağından öptüğüm o anı seçerdim."
            }
        },
        {
            photo: "photos/memory8.jpg",
            emoji: "✨",
            gradient: "linear-gradient(135deg, #f472b6, #f59e0b)",
            date: { en: "Memory #8", tr: "Anı #8" },
            caption: { en: "Sun-Kissed Us", tr: "Güneşin Altında Biz" },
            note: {
                en: "Sunlight on your face, your head resting next to mine — pure perfection.",
                tr: "Yüzüne vuran güneş, başının omzuma yaslanışı — saf mükemmellik."
            }
        },
        {
            photo: "photos/memory9.jpg",
            emoji: "🙈",
            gradient: "linear-gradient(135deg, #3b82f6, #ec4899)",
            date: { en: "Memory #9", tr: "Anı #9" },
            caption: { en: "Shy & Silly", tr: "Utangaç & Eğlenceli" },
            note: {
                en: "Even when you hide your face, you're still the cutest person in the whole world to me.",
                tr: "Yüzünü sakladığında bile benim için dünyanın en tatlı insanısın."
            }
        },
        {
            photo: "photos/memory10.jpg",
            emoji: "💛",
            gradient: "linear-gradient(135deg, #facc15, #f43f5e)",
            date: { en: "Memory #10", tr: "Anı #10" },
            caption: { en: "Cozy & Close", tr: "Sıcacık & Yan Yana" },
            note: {
                en: "Right next to you is my favorite place on earth. I love you more every single day, Hanna.",
                tr: "Senin hemen yanın dünyadaki en sevdiğim yer. Seni her geçen gün daha çok seviyorum Hanna."
            }
        }
    ],

    // İlişki Zaman Çizelgesi (Güncel güne göre dinamik olarak optimize edildi)
    timeline: [
        {
            icon: "💬",
            date: { en: "The First Spark", tr: "İlk Kıvılcım" },
            title: { en: "When Antalya met Glasgow", tr: "Antalya ile Glasgow'un kesişimi" },
            desc: {
                en: "From the very first message across 3,353 km, something felt different — warm, effortless, and real.",
                tr: "3.353 km öteden gelen daha ilk mesajda bile farklı bir şey vardı — sıcak, doğal ve gerçek."
            }
        },
        {
            icon: "❤️",
            date: { en: "07 October 2025", tr: "07 Ekim 2025" },
            title: { en: "Our Day — Kerem & Hanna", tr: "Bizim Günümüz — Kerem & Hanna" },
            desc: {
                en: "The official start of loving you every single second, from Antalya to Glasgow.",
                tr: "Antalya'dan Glasgow'a seni her saniye sevmenin resmi başlangıcı."
            }
        },
        {
            icon: "🌹",
            date: { en: "14 February 2026", tr: "14 Şubat 2026" },
            title: { en: "Our First Valentine's Day", tr: "İlk Sevgililer Günümüz" },
            desc: {
                en: "I built this little corner of the internet just to remind you that you are always in my heart.",
                tr: "Kalbimde her zaman yerin olduğunu hatırlatmak için internetin bu küçük köşesini senin için yaptım."
            }
        },
        {
            icon: "🎉",
            date: { en: "07 October 2026", tr: "07 Ekim 2026" },
            title: { en: "Our 1st Anniversary", tr: "1. Yıldönümümüz" },
            desc: {
                en: "A whole year of love, late-night calls, laughter, and proving that 3,353 km is nothing against us.",
                tr: "Sevgi, gece sohbetleri, kahkahalar ve 3.353 km'nin bize hiçbir şey olmadığını kanıtlayan koca bir yıl."
            }
        },
        {
            icon: "💍",
            isToday: true,
            title: { en: "Today & Forever Ahead", tr: "Bugün ve Sonsuza Dek" },
            desc: {
                en: "Still falling deeper in love with you every day — counting down until Antalya and Glasgow become 0 km.",
                tr: "Sana her geçen gün daha da derinden âşık oluyorum — Antalya ile Glasgow arası 0 km olana kadar gün sayıyoruz."
            }
        }
    ],

    // "Open When..." (Şu Zaman Aç) Mektupları
    openWhen: [
        {
            icon: "🥺",
            title: { en: "Open when you miss me", tr: "Beni özlediğinde aç" },
            sub: { en: "Tap to read", tr: "Okumak için dokun" },
            body: {
                en: "Close your eyes for five seconds and take a deep breath.\n\nRight now, wherever I am, I am missing you just as much. The miles between us are temporary, but what I feel for you is forever. Send me a text or call me — I'm always just one heartbeat away.",
                tr: "Beş saniyeliğine gözlerini kapat ve derin bir nefes al.\n\nŞu an nerede olursam olayım seni en az senin kadar özlüyorum. Aramızdaki kilometreler geçici ama sana hissettiklerim sonsuz. Bana yaz ya da ara — her zaman bir kalp atışı uzağındayım."
            }
        },
        {
            icon: "🌧️",
            title: { en: "Open when you're sad", tr: "Üzgün olduğunda aç" },
            sub: { en: "Tap to read", tr: "Okumak için dokun" },
            body: {
                en: "I hate that I can't wipe your tears in person right now, so let these words wrap around you like a hug.\n\nYou are stronger than whatever is hurting you today, and you never have to carry it alone. Tell me everything — I'm listening, and I'm always on your side.",
                tr: "Şu an yanında olup gözyaşlarını silememekten nefret ediyorum, bu yüzden bırak bu kelimeler sana sımsıkı sarılsın.\n\nBugün seni üzen her neyse ondan daha güçlüsün ve bunu asla tek başına taşımak zorunda değilsin. Bana her şeyi anlat — seni dinliyorum ve her zaman senin yanındayım."
            }
        },
        {
            icon: "🌙",
            title: { en: "Open when you can't sleep", tr: "Uyuyamadığında aç" },
            sub: { en: "Tap to read", tr: "Okumak için dokun" },
            body: {
                en: "Switch to Night Mode (🌙) and look at the stars for a moment.\n\nWe are looking up at the exact same sky. Let your mind rest, breathe slowly, and imagine my arms around you keeping you safe and warm until morning. Sweet dreams, my love.",
                tr: "Gece Modunu (🌙) aç ve bir anlığına yıldızlara bak.\n\nAynı gökyüzünün altındayız. Zihnini dinlendir, yavaşça nefes al ve sabaha kadar seni güvende ve sıcacık tutan kollarımı hayal et. Tatlı rüyalar sevgilim."
            }
        },
        {
            icon: "😊",
            title: { en: "Open when you need a smile", tr: "Gülümsemeye ihtiyacın olduğunda aç" },
            sub: { en: "Tap to read", tr: "Okumak için dokun" },
            body: {
                en: "Reminder: You have the prettiest smile in the entire universe, and yes, I'm still completely obsessed with you (and your cute 🍑).\n\nNow go tap 'Send a Kiss' 10 times — doctor's orders!",
                tr: "Hatırlatma: Evrendeki en güzel gülümsemeye sahipsin ve evet, sana hâlâ deli gibi âşığım (ve o tatlı 🍑'na da).\n\nŞimdi gidip 10 kez 'Öpücük Gönder' butonuna bas — doktor tavsiyesi!"
            }
        },
        {
            icon: "✈️",
            title: { en: "Open when distance feels hard", tr: "Mesafe zor geldiğinde aç" },
            sub: { en: "Tap to read", tr: "Okumak için dokun" },
            body: {
                en: "Long distance isn't easy, and it's okay to feel tired of waiting.\n\nEvery single day that passes is one day closer to never having to say goodbye at an airport again. You are worth every mile, every timezone, and every second of waiting.",
                tr: "Uzak mesafe kolay değil ve beklemekten yorulmuş hissetmen çok normal.\n\nGeçen her gün, bir daha hiç vedalaşmak zorunda kalmayacağımız güne bir adım daha yaklaştırıyor. Her kilometreye, her saat farkına ve beklediğim her saniyeye değersin."
            }
        },
        {
            icon: "💘",
            title: { en: "Open to know how much I love you", tr: "Seni ne kadar sevdiğimi bilmek için aç" },
            sub: { en: "Tap to read", tr: "Okumak için dokun" },
            body: {
                en: "More than all the stars in the sky, more than words could ever fit on this screen.\n\nI love who you are, how you make me feel, and the future I see when I look at you. Thank you for being mine, Hanna.",
                tr: "Gökyüzündeki tüm yıldızlardan daha fazla, bu ekrana sığabilecek tüm kelimelerden daha fazla.\n\nOlduğun kişiyi, bana hissettirdiklerini ve sana baktığımda gördüğüm geleceğimizi çok seviyorum. Benim olduğun için teşekkür ederim Hanna."
            }
        }
    ]
};

// =========================================================================
// BILINGUAL DICTIONARY (EN / TR)
// =========================================================================
const I18N = {
    en: {
        heroTitle: "HANNA, I LOVE YOU",
        envLetter: "For Hanna 💌",
        tapEnvelope: "Tap the envelope to open",
        questionTitle: "Do you love me?",
        yesBtn: "YES, I DO! ❤️",
        noBtn: "NO",
        waitTitle: "I’ll wait for you.",
        waitHint: "Tap anywhere on the card to continue",
        finalTitle: "I love you too. Forever & Always. ❤️",
        lovingYouFor: "Loving you for",
        loveNote: "The distance between us doesn't diminish my love for you. On the contrary, it grows stronger every day. I believe that one day, when we are together, all these difficult days will be replaced by happiness.",
        tabOverview: "💌 Love & Distance",
        tabOpenWhen: "✉️ Open When",
        tabMemories: "📸 Memories",
        tabTimeline: "📅 Our Story",
        reasonPrompt: "Tap below for a reason 💌",
        reasonDefault: "Every little thing about you makes me fall in love all over again.",
        reasonBtn: "Why I Love You? 💌",
        kissBtn: "Send a Kiss 💋",
        voiceTitle: "🎙️ Voice Note from Kerem",
        reunionLabel: "Next Reunion Countdown",
        reunionSoon: "Counting down to 0 km together ✈️❤️",
        reunionToday: "Today is the day we're together! 🎉❤️",
        openWhenIntro: "Tap any envelope whenever you need me close to you. 💌",
        memoriesIntro: "Tap any Polaroid to flip it and read the hidden note behind it. 📸",
        timelineIntro: "Every milestone that brought us closer. ✨",
        replayBtn: "↺ Replay",
        modalSign: "Always yours, Kerem ❤️",
        signature: "KEREM & HANNA · Since 07 Oct 2025",
        valToday: "Happy Valentine’s Day! It’s today. It’s us. ❤️",
        valCountdown: (d, h, m, s) => `Next Valentine’s Day in ${d}d · ${h}h · ${m}m · ${s}s`,
        counterFmt: (d, h, m, s) => `${d} days · ${h}h · ${m}m · ${s}s`,
        reunionFmt: (d, h, m, s) => `${d} days · ${h}h · ${m}m · ${s}s`,
        reasonBadge: (n, total) => `Reason #${n} of ${total} 💌`,
        kissToast: (n) => `Kiss #${n} sent to Hanna! 💋❤️`,
        musicOn: "Music playing 🎵",
        musicOff: "Music paused ⏸️",
        tapFirst: "Tap anywhere else first!",
        foreverToast: "Forever yours, Hanna 💗",
        replayToast: "Replaying from the start 💌",
        nightOn: "Starry Night Mode on 🌙✨",
        nightOff: "Romantic Day Mode on 🌸☀️",
        voiceMissing: "Add a voice.mp3 file in the folder to play Kerem's voice note 🎙️",
        flipHint: "Tap to flip back ↺",
        photoHint: "Add photo in /photos",
        typing: [
            "No matter the distance…",
            "No matter the time…",
            "I’m still here. I’m still yours."
        ],
        noMessages: [
            "Are you sure? 🥺",
            "Nice try 😏",
            "Wrong button, Hanna! ❤️",
            "You can't escape my love 💘",
            "Just tap YES already 😘"
        ],
        secrets: [
            "Secret unlocked: Kerem loves Hanna more than anything 💍",
            "Fun fact: I think about you 24/7 💭❤️",
            "Can't wait until distance is 0 km ✈️💖"
        ],
        reasons: [
            "Because your smile lights up my world.",
            "Because of your beautiful eyes.",
            "Because your voice is my favorite melody.",
            "Because of your boobs (🙈).",
            "Because of your cute 🍑.",
            "Because you are my best friend.",
            "Because I can be myself with you.",
            "Because you support my dreams.",
            "Because even silence with you is comfortable.",
            "Because you have the kindest heart.",
            "Because of how you look at me.",
            "Because you make me laugh like no one else.",
            "Because you are incredibly smart.",
            "Because of your warmth.",
            "Because I miss you every second we are apart.",
            "Because you are my home.",
            "Because of our inside jokes.",
            "Because you inspire me to be better.",
            "Because your hugs heal me.",
            "Because you are beautiful inside and out.",
            "Because of your passion.",
            "Because you care so deeply.",
            "Because we are a perfect team.",
            "Because of the way you say my name.",
            "Because you make ordinary days special.",
            "Because you act cute when you're mad.",
            "Because of your long late-night talks.",
            "Because I trust you with my life.",
            "Because you are my safe place.",
            "Because of your style.",
            "Because you understand me without words.",
            "Because every love song reminds me of you.",
            "Because looking at you brings me peace.",
            "Because of your gentleness.",
            "Because you are strong.",
            "Because I can't imagine a future without you.",
            "Because you accept me as I am.",
            "Because of the way you hold my hand.",
            "Because your happiness is my happiness.",
            "Because loving you is the easiest thing I've ever done."
        ]
    },
    tr: {
        heroTitle: "HANNA, SENİ SEVİYORUM",
        envLetter: "Hanna İçin 💌",
        tapEnvelope: "Açmak için zarfa dokun",
        questionTitle: "Beni seviyor musun?",
        yesBtn: "EVET, SEVİYORUM! ❤️",
        noBtn: "HAYIR",
        waitTitle: "Seni bekleyeceğim.",
        waitHint: "Devam etmek için karta dokun",
        finalTitle: "Ben de seni seviyorum. Sonsuza dek. ❤️",
        lovingYouFor: "Seni sevdiğim süre",
        loveNote: "Aramızdaki mesafe sana olan sevgimi azaltmıyor; aksine her gün daha da büyütüyor. Bir gün yan yana geldiğimizde, tüm bu zor günlerin yerini mutluluğun alacağına inanıyorum.",
        tabOverview: "💌 Aşk & Mesafe",
        tabOpenWhen: "✉️ Şu Zaman Aç",
        tabMemories: "📸 Anılarımız",
        tabTimeline: "📅 Hikâyemiz",
        reasonPrompt: "Bir sebep görmek için dokun 💌",
        reasonDefault: "Seninle ilgili her küçük detay beni sana yeniden âşık ediyor.",
        reasonBtn: "Seni Neden Seviyorum? 💌",
        kissBtn: "Öpücük Gönder 💋",
        voiceTitle: "🎙️ Kerem'den Sesli Mesaj",
        reunionLabel: "Buluşmamıza Kalan Süre",
        reunionSoon: "0 km olacağımız günü bekliyoruz ✈️❤️",
        reunionToday: "Bugün kavuşma günümüz! 🎉❤️",
        openWhenIntro: "Bana ihtiyaç duyduğun her an bir zarf seçip açabilirsin. 💌",
        memoriesIntro: "Arkasındaki gizli notu okumak için herhangi bir Polaroid'e dokun. 📸",
        timelineIntro: "Bizi birbirimize yaklaştıran her özel an. ✨",
        replayBtn: "↺ Başa Sar",
        modalSign: "Her zaman senin, Kerem ❤️",
        signature: "KEREM & HANNA · 07 Ekim 2025'ten Beri",
        valToday: "Sevgililer Günümüz Kutlu Olsun! Bugün bizim günümüz. ❤️",
        valCountdown: (d, h, m, s) => `Sonraki Sevgililer Günü'ne ${d}g · ${h}s · ${m}dk · ${s}sn`,
        counterFmt: (d, h, m, s) => `${d} gün · ${h}s · ${m}dk · ${s}sn`,
        reunionFmt: (d, h, m, s) => `${d} gün · ${h}s · ${m}dk · ${s}sn`,
        reasonBadge: (n, total) => `${total} Sebepten #${n} 💌`,
        kissToast: (n) => `Hanna'ya #${n}. öpücük gönderildi! 💋❤️`,
        musicOn: "Müzik çalıyor 🎵",
        musicOff: "Müzik duraklatıldı ⏸️",
        tapFirst: "Önce ekranda başka bir yere dokun!",
        foreverToast: "Sonsuza dek senin, Hanna 💗",
        replayToast: "Baştan oynatılıyor 💌",
        nightOn: "Yıldızlı Gece Modu açıldı 🌙✨",
        nightOff: "Romantik Gündüz Modu açıldı 🌸☀️",
        voiceMissing: "Sesli mesaj için klasöre voice.mp3 dosyanı ekle 🎙️",
        flipHint: "Geri çevirmek için dokun ↺",
        photoHint: "/photos klasörüne ekle",
        typing: [
            "Mesafe ne olursa olsun…",
            "Zaman ne kadar geçerse geçsin…",
            "Ben hâlâ buradayım. Hâlâ seninim."
        ],
        noMessages: [
            "Emin misin? 🥺",
            "Güzel deneme 😏",
            "Yanlış buton Hanna! ❤️",
            "Sevgimden kaçamazsın 💘",
            "Hadi EVET'e bas artık 😘"
        ],
        secrets: [
            "Gizli mesaj: Kerem, Hanna'yı her şeyden çok seviyor 💍",
            "Küçük bir gerçek: 7/24 aklımdasın 💭❤️",
            "Mesafenin 0 km olacağı günü sabırsızlıkla bekliyorum ✈️💖"
        ],
        reasons: [
            "Çünkü gülümsemen dünyamı aydınlatıyor.",
            "Çünkü gözlerin çok güzel.",
            "Çünkü sesin en sevdiğim melodi.",
            "Çünkü göğüslerin (🙈).",
            "Çünkü o tatlı 🍑'n.",
            "Çünkü en yakın arkadaşımsın.",
            "Çünkü senin yanında kendim olabiliyorum.",
            "Çünkü hayallerimi destekliyorsun.",
            "Çünkü seninle sessizlik bile huzurlu.",
            "Çünkü dünyanın en temiz kalbine sahipsin.",
            "Çünkü bana bakışın bambaşka.",
            "Çünkü beni kimsenin güldüremediği gibi güldürüyorsun.",
            "Çünkü inanılmaz zekisin.",
            "Çünkü içimi ısıtan bir sıcaklığın var.",
            "Çünkü ayrı olduğumuz her saniye seni özlüyorum.",
            "Çünkü benim evim sensin.",
            "Çünkü sadece ikimizin anladığı şakalarımız var.",
            "Çünkü daha iyi biri olmam için bana ilham veriyorsun.",
            "Çünkü sarılman beni iyileştiriyor.",
            "Çünkü için de dışın da çok güzel.",
            "Çünkü tutkunu seviyorum.",
            "Çünkü çok derin ve içten seviyorsun.",
            "Çünkü harika bir takımız.",
            "Çünkü adımı söyleyişini seviyorum.",
            "Çünkü sıradan günleri bile özel kılıyorsun.",
            "Çünkü kızdığında bile çok tatlı oluyorsun.",
            "Çünkü bitmeyen gece sohbetlerimiz harika.",
            "Çünkü sana hayatımı emanet edecek kadar güveniyorum.",
            "Çünkü güvenli limanımsın.",
            "Çünkü tarzına bayılıyorum.",
            "Çünkü konuşmadan bile beni anlıyorsun.",
            "Çünkü her aşk şarkısı bana seni hatırlatıyor.",
            "Çünkü sana bakmak bana huzur veriyor.",
            "Çünkü çok zarif ve naziksin.",
            "Çünkü çok güçlüsün.",
            "Çünkü sensiz bir gelecek hayal edemiyorum.",
            "Çünkü beni olduğum gibi kabul ediyorsun.",
            "Çünkü elimi tutuşunu seviyorum.",
            "Çünkü senin mutluluğun benim mutluluğum.",
            "Çünkü seni sevmek hayatımda yaptığım en kolay şey."
        ]
    }
};

// =========================================================================
// DOM ELEMENTS
// =========================================================================
const el = {
    s1: document.getElementById("s1"),
    s2: document.getElementById("s2"),
    s3: document.getElementById("s3"),
    s4: document.getElementById("s4"),
    env: document.getElementById("env"),
    yesBtn: document.getElementById("yesBtn"),
    noBtn: document.getElementById("noBtn"),
    noHint: document.getElementById("noHint"),
    waitCard: document.getElementById("waitCard"),
    reasonBtn: document.getElementById("reasonBtn"),
    hugBtn: document.getElementById("hugBtn"),
    replayBtn: document.getElementById("replayBtn"),
    reasonBox: document.getElementById("reasonBox"),
    reasonBadge: document.getElementById("reasonBadge"),
    reasonText: document.getElementById("reasonText"),
    signature: document.getElementById("signature"),
    musicBtn: document.getElementById("musicBtn"),
    langBtn: document.getElementById("langBtn"),
    langFlag: document.getElementById("langFlag"),
    langLabel: document.getElementById("langLabel"),
    themeBtn: document.getElementById("themeBtn"),
    song: document.getElementById("song"),
    whoosh: document.getElementById("whoosh"),
    voiceAudio: document.getElementById("voiceAudio"),
    voiceCard: document.getElementById("voiceCard"),
    voicePlayBtn: document.getElementById("voicePlayBtn"),
    voiceTime: document.getElementById("voiceTime"),
    voiceProgressWrap: document.getElementById("voiceProgressWrap"),
    voiceProgressBar: document.getElementById("voiceProgressBar"),
    cityA: document.getElementById("cityA"),
    cityB: document.getElementById("cityB"),
    distanceKm: document.getElementById("distanceKm"),
    reunionCountdown: document.getElementById("reunionCountdown"),
    openWhenGrid: document.getElementById("openWhenGrid"),
    polaroidGrid: document.getElementById("polaroidGrid"),
    timelineList: document.getElementById("timelineList"),
    letterModal: document.getElementById("letterModal"),
    modalClose: document.getElementById("modalClose"),
    modalIcon: document.getElementById("modalIcon"),
    modalTitle: document.getElementById("modalTitle"),
    modalBody: document.getElementById("modalBody"),
    toast: document.getElementById("toast"),
    touchLayer: document.getElementById("touchLayer"),
    ambientBg: document.getElementById("ambientBg"),
    starrySky: document.getElementById("starrySky"),
    canvas: document.getElementById("fx"),
    valCountdown: document.getElementById("valCountdown"),
    counterText: document.getElementById("counterText")
};

// =========================================================================
// STATE
// =========================================================================
let lang = localStorage.getItem("hanna_lang") || "en";
let isNight = localStorage.getItem("hanna_night") === "true";
let musicStarted = false;
let isPlaying = false;
let wasMusicPlayingBeforeVoice = false;
let intervalCounter = null;
let fireworksRunning = false;
let finalReached = false;
let typingAborted = false;
let noAttempts = 0;
let kissCount = 0;
let secretIndex = 0;
let envelopeOpened = false;
let currentReasonIdx = null;
let reasonDeck = [];
let seenReasons = 0;

function t() {
    return I18N[lang];
}

function pad(n) {
    return String(n).padStart(2, "0");
}

function showStage(targetEl) {
    [el.s1, el.s2, el.s3, el.s4].forEach((stage) => {
        stage.classList.toggle("active", stage === targetEl);
    });
}

function toast(msg, duration = 2600) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(el.toast._t);
    el.toast._t = setTimeout(() => el.toast.classList.remove("show"), duration);
}

// =========================================================================
// NIGHT / STARRY SKY MODE
// =========================================================================
function initStarrySky() {
    const starCount = window.innerWidth < 700 ? 60 : 110;
    for (let i = 0; i < starCount; i++) {
        const s = document.createElement("span");
        s.className = "star";
        const size = 1.5 + Math.random() * 2.5;
        s.style.width = `${size}px`;
        s.style.height = `${size}px`;
        s.style.left = `${Math.random() * 100}%`;
        s.style.top = `${Math.random() * 100}%`;
        s.style.setProperty("--dur", `${2.2 + Math.random() * 3.5}s`);
        s.style.setProperty("--delay", `${Math.random() * 4}s`);
        el.starrySky.appendChild(s);
    }
    for (let i = 0; i < 3; i++) {
        const shoot = document.createElement("span");
        shoot.className = "shooting-star";
        shoot.style.left = `${40 + Math.random() * 60}%`;
        shoot.style.top = `${5 + Math.random() * 35}%`;
        shoot.style.animationDelay = `${i * 3.2 + Math.random() * 2}s`;
        el.starrySky.appendChild(shoot);
    }
}
initStarrySky();

function applyTheme(announce = false) {
    document.body.classList.toggle("night", isNight);
    el.themeBtn.textContent = isNight ? "☀️" : "🌙";
    localStorage.setItem("hanna_night", String(isNight));
    if (announce) {
        toast(isNight ? t().nightOn : t().nightOff, 2000);
    }
}

el.themeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    isNight = !isNight;
    applyTheme(true);
});

// =========================================================================
// LANGUAGE SWITCHER (EN / TR)
// =========================================================================
function applyLanguage() {
    const dict = t();
    document.documentElement.lang = lang;
    document.title = lang === "en" ? "For You, Hanna ❤️" : "Senin İçin, Hanna ❤️";
    el.langFlag.textContent = lang === "en" ? "🇬🇧" : "🇹🇷";
    el.langLabel.textContent = lang.toUpperCase();

    document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.getAttribute("data-i18n");
        if (dict[key] && typeof dict[key] === "string") {
            node.textContent = dict[key];
        }
    });

    if (noAttempts > 0) {
        el.noHint.textContent = dict.noMessages[(noAttempts - 1) % dict.noMessages.length];
    }

    el.signature.textContent = dict.signature;
    el.cityA.textContent = CONFIG.cityA[lang];
    el.cityB.textContent = CONFIG.cityB[lang];
    el.distanceKm.textContent = `${CONFIG.distanceKm.toLocaleString()} km ❤️`;

    if (currentReasonIdx !== null) {
        el.reasonBadge.textContent = dict.reasonBadge(seenReasons, dict.reasons.length);
        el.reasonText.textContent = dict.reasons[currentReasonIdx];
    }

    renderOpenWhen();
    renderMemories();
    renderTimeline();
    updateValCountdown();
    updateReunionCountdown();
    if (finalReached) updateLoveCounterOnce();
}

el.langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    lang = lang === "en" ? "tr" : "en";
    localStorage.setItem("hanna_lang", lang);
    applyLanguage();
    toast(lang === "tr" ? "Türkçe'ye geçildi 🇹🇷" : "Switched to English 🇬🇧", 1800);
});

// =========================================================================
// AMBIENT HEARTS & TOUCH HEARTS
// =========================================================================
function initAmbientBackground() {
    const symbols = ["💗", "💖", "💕", "✨", "❤️"];
    const count = window.innerWidth < 700 ? 12 : 18;
    for (let i = 0; i < count; i++) {
        const node = document.createElement("span");
        node.className = "ambient-heart";
        node.textContent = symbols[i % symbols.length];
        node.style.left = `${Math.random() * 100}%`;
        node.style.fontSize = `${14 + Math.random() * 16}px`;
        node.style.animationDuration = `${9 + Math.random() * 10}s`;
        node.style.animationDelay = `${Math.random() * 10}s`;
        el.ambientBg.appendChild(node);
    }
}
initAmbientBackground();

const TOUCH_EMOJIS = ["❤️", "💖", "💗", "💕", "✨"];
function spawnTouchHeart(x, y, emoji) {
    const node = document.createElement("span");
    node.className = "touchHeart";
    node.textContent = emoji || TOUCH_EMOJIS[Math.floor(Math.random() * TOUCH_EMOJIS.length)];
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    node.style.fontSize = `${18 + Math.random() * 14}px`;
    el.touchLayer.appendChild(node);
    setTimeout(() => node.remove(), 1150);
}

window.addEventListener("pointerdown", (e) => {
    spawnTouchHeart(e.clientX, e.clientY);
});

// =========================================================================
// MUSIC CONTROL
// =========================================================================
async function startMusic() {
    if (musicStarted && !el.song.paused) return;
    try {
        await el.song.play();
        musicStarted = true;
        isPlaying = true;
        updateMusicBtn();
    } catch {
        isPlaying = false;
        updateMusicBtn();
    }
}

function toggleMusic() {
    if (el.song.paused) {
        el.song.play().then(() => {
            musicStarted = true;
            isPlaying = true;
            updateMusicBtn();
            toast(t().musicOn);
        }).catch(() => toast(t().tapFirst));
    } else {
        el.song.pause();
        isPlaying = false;
        updateMusicBtn();
        toast(t().musicOff);
    }
}

function updateMusicBtn() {
    el.musicBtn.classList.toggle("playing", isPlaying);
    el.musicBtn.textContent = isPlaying ? "🔊" : "🔇";
}

el.musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMusic();
});

function firstGesture() {
    startMusic();
    window.removeEventListener("pointerdown", firstGesture);
    window.removeEventListener("keydown", firstGesture);
}
window.addEventListener("pointerdown", firstGesture);
window.addEventListener("keydown", firstGesture);

// =========================================================================
// STAGE 1: ENVELOPE (No Password — Direct to Question)
// =========================================================================
function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    el.env.classList.add("open");
    el.whoosh.currentTime = 0;
    el.whoosh.play().catch(() => {});
    startMusic();

    setTimeout(() => {
        showStage(el.s2);
    }, 1050);
}

el.env.addEventListener("click", openEnvelope);
el.env.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope();
    }
});

// =========================================================================
// STAGE 2: YES / NO QUESTION
// =========================================================================
function dodgeNo() {
    noAttempts++;
    const maxX = Math.min(130, window.innerWidth * 0.28);
    const maxY = Math.min(90, window.innerHeight * 0.16);
    const dx = (Math.random() * 2 - 1) * maxX;
    const dy = (Math.random() * 2 - 1) * maxY;

    el.noBtn.style.transform = `translate(${dx}px, ${dy}px) scale(${Math.max(0.72, 1 - noAttempts * 0.05)})`;
    el.yesBtn.style.transform = `scale(${Math.min(1.28, 1 + noAttempts * 0.06)})`;
    const msgs = t().noMessages;
    el.noHint.textContent = msgs[(noAttempts - 1) % msgs.length];
}

el.noBtn.addEventListener("pointerenter", dodgeNo);
el.noBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    dodgeNo();
});

el.yesBtn.addEventListener("click", async () => {
    startMusic();
    finalReached = false;
    typingAborted = false;
    showStage(el.s3);
    await runTyping();
    if (!typingAborted && !finalReached) {
        setTimeout(() => {
            if (!finalReached) goFinal();
        }, 900);
    }
});

// =========================================================================
// STAGE 3: TYPING
// =========================================================================
const typeLines = [
    document.getElementById("type1"),
    document.getElementById("type2"),
    document.getElementById("type3")
];

function typeText(node, text) {
    return new Promise((resolve) => {
        if (typingAborted) return resolve();
        node.innerHTML = `<span class="cursor"></span>`;
        const cursor = node.querySelector(".cursor");
        let i = 0;

        function char() {
            if (typingAborted) {
                cursor.remove();
                return resolve();
            }
            if (i < text.length) {
                cursor.insertAdjacentText("beforebegin", text.charAt(i));
                i++;
                setTimeout(char, 30 + Math.random() * 26);
            } else {
                cursor.remove();
                resolve();
            }
        }
        setTimeout(char, 320);
    });
}

async function runTyping() {
    typeLines.forEach((l) => (l.innerText = ""));
    const lines = t().typing;
    await typeText(typeLines[0], lines[0]);
    await typeText(typeLines[1], lines[1]);
    await typeText(typeLines[2], lines[2]);
}

function goFinal() {
    if (finalReached) return;
    finalReached = true;
    typingAborted = true;
    showStage(el.s4);
    startHeartFireworks();
    spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.35, 1.3);
    toast(t().foreverToast);
    startLoveCounter();
}

el.waitCard.addEventListener("click", goFinal);
el.waitCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goFinal();
    }
});

// =========================================================================
// STAGE 4: TABS
// =========================================================================
document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        document.querySelectorAll(".tab-btn").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".tab-panel").forEach((panel) => {
            panel.classList.toggle("active", panel.id === `tab-${target}`);
        });
    });
});

// =========================================================================
// LOVE COUNTER & REUNION COUNTDOWN
// =========================================================================
function updateLoveCounterOnce() {
    const now = new Date();
    const diff = Math.max(0, now - CONFIG.loveStart);
    const sec = Math.floor(diff / 1000);
    const days = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    el.counterText.textContent = t().counterFmt(days, pad(hours), pad(mins), pad(secs));
}

function startLoveCounter() {
    if (intervalCounter) clearInterval(intervalCounter);
    updateLoveCounterOnce();
    intervalCounter = setInterval(() => {
        updateLoveCounterOnce();
        updateReunionCountdown();
    }, 1000);
}

function updateReunionCountdown() {
    if (!CONFIG.reunionDate) {
        el.reunionCountdown.textContent = t().reunionSoon;
        return;
    }
    const now = new Date();
    const diff = CONFIG.reunionDate - now;
    if (diff <= 0) {
        el.reunionCountdown.textContent = t().reunionToday;
        return;
    }
    const sec = Math.floor(diff / 1000);
    const days = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    el.reunionCountdown.textContent = t().reunionFmt(days, pad(hours), pad(mins), pad(secs));
}

// =========================================================================
// WHY I LOVE YOU & KISS & REPLAY & SECRET
// =========================================================================
function nextReasonIndex() {
    const total = t().reasons.length;
    if (reasonDeck.length === 0) {
        reasonDeck = Array.from({ length: total }, (_, idx) => idx);
        for (let i = reasonDeck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [reasonDeck[i], reasonDeck[j]] = [reasonDeck[j], reasonDeck[i]];
        }
    }
    return reasonDeck.pop();
}

el.reasonBtn.addEventListener("click", () => {
    const dict = t();
    currentReasonIdx = nextReasonIndex();
    seenReasons = (seenReasons % dict.reasons.length) + 1;

    el.reasonBadge.textContent = dict.reasonBadge(seenReasons, dict.reasons.length);
    el.reasonText.textContent = dict.reasons[currentReasonIdx];
    el.reasonBox.classList.remove("pop");
    void el.reasonBox.offsetWidth;
    el.reasonBox.classList.add("pop");

    spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.42, 0.9);
});

el.hugBtn.addEventListener("click", () => {
    kissCount++;
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            spawnTouchHeart(
                x + (Math.random() * 240 - 120),
                y + (Math.random() * 140 - 70),
                i % 2 === 0 ? "💋" : "💖"
            );
        }, i * 65);
    }
    spawnHeartBurst(x, y * 0.65, 1.0);
    toast(t().kissToast(kissCount), 2200);
});

el.replayBtn.addEventListener("click", () => {
    envelopeOpened = false;
    finalReached = false;
    typingAborted = true;
    noAttempts = 0;
    el.env.classList.remove("open");
    el.noBtn.style.transform = "";
    el.yesBtn.style.transform = "";
    el.noHint.textContent = "";
    showStage(el.s1);
    toast(t().replayToast, 1800);
});

function triggerSecret() {
    const msgs = t().secrets;
    toast(msgs[secretIndex % msgs.length], 3200);
    secretIndex++;
    spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.5, 1.1);
}

el.signature.addEventListener("click", triggerSecret);
el.signature.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerSecret();
    }
});

// =========================================================================
// VOICE NOTE PLAYER (voice.mp3)
// =========================================================================
el.voiceAudio.src = CONFIG.voiceFile;

function formatAudioTime(sec) {
    if (!Number.isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${pad(s)}`;
}

function stopVoiceUI() {
    el.voiceCard.classList.remove("playing");
    el.voicePlayBtn.textContent = "▶";
    if (wasMusicPlayingBeforeVoice) {
        wasMusicPlayingBeforeVoice = false;
        el.song.play().then(() => {
            isPlaying = true;
            updateMusicBtn();
        }).catch(() => {});
    }
}

el.voicePlayBtn.addEventListener("click", async () => {
    if (el.voiceAudio.paused) {
        try {
            if (!el.song.paused) {
                wasMusicPlayingBeforeVoice = true;
                el.song.pause();
                isPlaying = false;
                updateMusicBtn();
            }
            await el.voiceAudio.play();
            el.voiceCard.classList.add("playing");
            el.voicePlayBtn.textContent = "⏸";
        } catch {
            wasMusicPlayingBeforeVoice = false;
            toast(t().voiceMissing, 3500);
        }
    } else {
        el.voiceAudio.pause();
        stopVoiceUI();
    }
});

el.voiceAudio.addEventListener("timeupdate", () => {
    const dur = el.voiceAudio.duration || 0;
    const cur = el.voiceAudio.currentTime || 0;
    el.voiceTime.textContent = `${formatAudioTime(cur)} / ${formatAudioTime(dur)}`;
    if (dur > 0) {
        el.voiceProgressBar.style.width = `${(cur / dur) * 100}%`;
    }
});

el.voiceAudio.addEventListener("loadedmetadata", () => {
    el.voiceTime.textContent = `0:00 / ${formatAudioTime(el.voiceAudio.duration)}`;
});

el.voiceAudio.addEventListener("ended", () => {
    el.voiceProgressBar.style.width = "0%";
    stopVoiceUI();
});

el.voiceProgressWrap.addEventListener("click", (e) => {
    const dur = el.voiceAudio.duration;
    if (!dur) return;
    const rect = el.voiceProgressWrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    el.voiceAudio.currentTime = ratio * dur;
});

// =========================================================================
// OPEN WHEN ENVELOPES + MODAL
// =========================================================================
function renderOpenWhen() {
    el.openWhenGrid.innerHTML = "";
    CONFIG.openWhen.forEach((item) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "mini-env";
        card.innerHTML = `
            <span class="mini-env-icon">${item.icon}</span>
            <span class="mini-env-title">${item.title[lang]}</span>
            <span class="mini-env-sub">${item.sub[lang]}</span>
        `;
        card.addEventListener("click", () => openLetterModal(item));
        el.openWhenGrid.appendChild(card);
    });
}

function openLetterModal(item) {
    el.modalIcon.textContent = item.icon;
    el.modalTitle.textContent = item.title[lang];
    el.modalBody.textContent = item.body[lang];
    el.letterModal.classList.add("show");
    el.letterModal.setAttribute("aria-hidden", "false");
    spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.4, 0.7);
}

function closeLetterModal() {
    el.letterModal.classList.remove("show");
    el.letterModal.setAttribute("aria-hidden", "true");
}

el.modalClose.addEventListener("click", closeLetterModal);
el.letterModal.addEventListener("click", (e) => {
    if (e.target === el.letterModal) closeLetterModal();
});
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLetterModal();
});

// =========================================================================
// POLAROID MEMORIES (3D FLIP)
// =========================================================================
function renderMemories() {
    el.polaroidGrid.innerHTML = "";
    CONFIG.memories.forEach((mem) => {
        const card = document.createElement("div");
        card.className = "polaroid-card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");

        card.innerHTML = `
            <div class="polaroid-inner">
                <div class="polaroid-front">
                    <div class="polaroid-photo" style="background: ${mem.gradient}">
                        <img src="${mem.photo}" alt="${mem.caption[lang]}" loading="lazy"
                             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="polaroid-placeholder" style="display:none;">
                            <span>${mem.emoji}</span>
                            <small>${t().photoHint}</small>
                        </div>
                    </div>
                    <div class="polaroid-caption">${mem.caption[lang]}</div>
                    <div class="polaroid-date">${mem.date[lang]}</div>
                </div>
                <div class="polaroid-back">
                    <div class="polaroid-back-icon">${mem.emoji}</div>
                    <p class="polaroid-back-note">${mem.note[lang]}</p>
                    <span class="polaroid-flip-hint">${t().flipHint}</span>
                </div>
            </div>
        `;

        const toggleFlip = () => card.classList.toggle("flipped");
        card.addEventListener("click", toggleFlip);
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleFlip();
            }
        });
        el.polaroidGrid.appendChild(card);
    });
}

// =========================================================================
// RELATIONSHIP TIMELINE
// =========================================================================
function renderTimeline() {
    el.timelineList.innerHTML = "";
    const now = new Date();
    const totalDays = Math.max(1, Math.floor((now - CONFIG.loveStart) / 86400000));
    const todayFormatted = now.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    CONFIG.timeline.forEach((item) => {
        const dateLabel = item.isToday
            ? (lang === "tr" ? `Bugün · ${todayFormatted} (${totalDays}. Gün)` : `Today · ${todayFormatted} (Day ${totalDays})`)
            : item.date[lang];

        const row = document.createElement("div");
        row.className = "timeline-item";
        row.innerHTML = `
            <div class="timeline-dot">${item.icon}</div>
            <div class="timeline-date">${dateLabel}</div>
            <h3 class="timeline-title">${item.title[lang]}</h3>
            <p class="timeline-desc">${item.desc[lang]}</p>
        `;
        el.timelineList.appendChild(row);
    });
}

// =========================================================================
// PARTICLE SYSTEM (Fireworks & Rain)
// =========================================================================
const ctx = el.canvas.getContext("2d");
let W = 0, H = 0, dpr = 1;

function resize() {
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    W = el.canvas.width = window.innerWidth * dpr;
    H = el.canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    el.canvas.style.width = `${window.innerWidth}px`;
    el.canvas.style.height = `${window.innerHeight}px`;
}
window.addEventListener("resize", resize);

const particles = [];

function spawnHeartBurst(cx, cy, density = 1) {
    const n = Math.floor(34 * density);
    for (let i = 0; i < n; i++) {
        const angle = (Math.PI * 2) * (i / n);
        const speed = 2 + Math.random() * 3.2;
        const isText = Math.random() < 0.08;
        particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed * (0.5 + Math.random()),
            vy: Math.sin(angle) * speed * (0.5 + Math.random()) - 2,
            life: 1.0,
            decay: 0.015 + Math.random() * 0.018,
            type: isText ? "text" : "heart",
            text: Math.random() < 0.5 ? "K&H" : "07.10",
            size: isText ? 15 + Math.random() * 8 : 8 + Math.random() * 9,
            color: Math.random() < 0.5 ? "#ff4d7d" : "#e11d48",
            behavior: "burst"
        });
    }
}

function spawnRainHeart() {
    const isText = Math.random() < 0.04;
    particles.push({
        x: Math.random() * (W / dpr),
        y: -20,
        vx: 0,
        vy: 1 + Math.random() * 1.7,
        life: 1.0,
        decay: 0,
        type: isText ? "text" : "heart",
        text: Math.random() < 0.5 ? "K&H" : "07.10",
        size: isText ? 14 + Math.random() * 6 : 8 + Math.random() * 10,
        color: Math.random() < 0.5 ? "#ff4d7d" : "#e11d48",
        behavior: "rain",
        wobble: Math.random() * Math.PI * 2
    });
}

function startHeartFireworks() {
    if (fireworksRunning) return;
    fireworksRunning = true;
    el.canvas.classList.add("show");
    resize();

    function loop() {
        ctx.clearRect(0, 0, W / dpr, H / dpr);

        const isMobile = window.innerWidth < 800;
        if (Math.random() < (isMobile ? 0.06 : 0.11) && particles.length < 160) {
            spawnRainHeart();
        }
        if (Math.random() < (isMobile ? 0.007 : 0.014) && particles.length < 140) {
            spawnHeartBurst(
                Math.random() * (W / dpr),
                Math.random() * (H / dpr) * 0.55,
                0.55
            );
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            if (p.behavior === "rain") {
                p.y += p.vy;
                p.wobble += 0.045;
                p.x += Math.sin(p.wobble) * 0.5;
                if (p.y > H / dpr + 50) {
                    particles.splice(i, 1);
                    continue;
                }
            } else {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.09;
                p.life -= p.decay;
                if (p.life <= 0) {
                    particles.splice(i, 1);
                    continue;
                }
            }

            ctx.globalAlpha = p.behavior === "rain" ? 0.78 : Math.max(0, p.life);
            ctx.fillStyle = p.color;

            if (p.type === "text") {
                ctx.font = `800 ${p.size}px Outfit, sans-serif`;
                ctx.fillText(p.text, p.x, p.y);
            } else {
                ctx.font = `${p.size}px serif`;
                ctx.fillText("❤️", p.x, p.y);
            }
        }
        requestAnimationFrame(loop);
    }
    loop();
}

// =========================================================================
// SMART VALENTINE'S DAY COUNTDOWN (Stage 1)
// =========================================================================
function getNextValentine(now) {
    const year = now.getFullYear();
    const thisYearVal = new Date(year, 1, 14, 0, 0, 0);
    if (now.getMonth() === 1 && now.getDate() === 14) return null;
    return now > thisYearVal ? new Date(year + 1, 1, 14, 0, 0, 0) : thisYearVal;
}

function updateValCountdown() {
    const now = new Date();
    const target = getNextValentine(now);
    if (!target) {
        el.valCountdown.textContent = t().valToday;
        return;
    }
    const diff = Math.max(0, target - now);
    const sec = Math.floor(diff / 1000);
    const days = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    el.valCountdown.textContent = t().valCountdown(days, pad(hours), pad(mins), pad(secs));
}

// =========================================================================
// INITIALIZE
// =========================================================================
applyTheme(false);
applyLanguage();
setInterval(updateValCountdown, 1000);
