// =========================================================================
// EASY CUSTOMIZATION CONFIG (Buradan tarih, şehir, fotoğraf ve notları düzenle)
// =========================================================================
const CONFIG = {
    loveStart: new Date(2025, 9, 7, 0, 0, 0),      // 7 Ekim 2025 (Ay 0'dan başlar: 9 = Ekim)
    reunionDate: new Date(2027, 1, 14, 0, 0, 0),   // Bir sonraki buluşma tarihi (İstersen null yapabilirsin)
    cityA: { en: "Antalya, Turkey", tr: "Antalya, Türkiye", pl: "Antalya, Turcja" },
    cityB: { en: "Glasgow, Scotland", tr: "Glasgow, İskoçya", pl: "Glasgow, Szkocja" },
    distanceKm: 3353,                              // Antalya ↔ Glasgow gerçek mesafe (km)
    voiceFile: "voice.mp3",                        // Klasöre voice.mp3 koyduğunda sesli mesaj kartı görünür

    // Polaroid Fotoğrafları (10 Anı — Her biri EN, TR & PL başlık ve arka yüz notu ile)
    memories: [
        {
            photo: "photos/memory1.jpg",
            emoji: "🖤",
            gradient: "linear-gradient(135deg, #2d1b3d, #e11d48)",
            date: { en: "Memory #1", tr: "Anı #1", pl: "Wspomnienie nr 1" },
            caption: { en: "Night Out With You", tr: "Seninle Gece Gezmesi", pl: "Nocne wyjście z Tobą" },
            note: {
                en: "Matching in black, shining brighter than the whole night. Every evening with you feels like magic.",
                tr: "Siyahlar içinde, bütün geceden daha çok parlıyoruz. Seninle her akşam bir büyü gibi.",
                pl: "Oboje na czarno, jaśniejsi niż cała ta noc. Każdy wieczór z Tobą jest jak magia."
            }
        },
        {
            photo: "photos/memory2.jpg",
            emoji: "☁️",
            gradient: "linear-gradient(135deg, #60a5fa, #f472b6)",
            date: { en: "Memory #2", tr: "Anı #2", pl: "Wspomnienie nr 2" },
            caption: { en: "Blue Skies & Silly Smiles", tr: "Mavi Gökyüzü & Tatlılık", pl: "Błękitne niebo i głupie minki" },
            note: {
                en: "Even under the bluest sky, my favorite view is still your playful face right next to mine.",
                tr: "En mavi gökyüzünün altında bile en sevdiğim manzara hâlâ yanımdaki o tatlı yüzün.",
                pl: "Nawet pod najbardziej błękitnym niebem moim ulubionym widokiem jest Twoja rozbawiona buzia tuż obok mojej."
            }
        },
        {
            photo: "photos/memory3.jpg",
            emoji: "🌅",
            gradient: "linear-gradient(135deg, #fb923c, #f43f5e)",
            date: { en: "Memory #3", tr: "Anı #3", pl: "Wspomnienie nr 3" },
            caption: { en: "Golden Hour Hugs", tr: "Gün Batımı Sarılması", pl: "Uściski o zachodzie słońca" },
            note: {
                en: "Wrapped in your arms under the warm sun — this is what home feels like to me.",
                tr: "Sıcak güneşin altında kollarının arasında olmak — benim için ev tam olarak bu.",
                pl: "Być w Twoich ramionach, w ciepłym słońcu — właśnie tym jest dla mnie dom."
            }
        },
        {
            photo: "photos/memory4.jpg",
            emoji: "🥂",
            gradient: "linear-gradient(135deg, #f59e0b, #be123c)",
            date: { en: "Memory #4", tr: "Anı #4", pl: "Wspomnienie nr 4" },
            caption: { en: "Our Favorite Date Night", tr: "En Güzel Akşamımız", pl: "Nasza ulubiona randka" },
            note: {
                en: "Warm lights, good drinks, and the prettiest girl in the room leaning right into me.",
                tr: "Sıcak ışıklar, güzel içecekler ve ortamdaki en güzel kız tam yanı başımda.",
                pl: "Ciepłe światła, dobre drinki i najpiękniejsza dziewczyna na sali, wtulona prosto we mnie."
            }
        },
        {
            photo: "photos/memory5.jpg",
            emoji: "💋",
            gradient: "linear-gradient(135deg, #fb7185, #f43f5e)",
            date: { en: "Memory #5", tr: "Anı #5", pl: "Wspomnienie nr 5" },
            caption: { en: "My Cutest Kiss", tr: "En Tatlı Öpücüğüm", pl: "Mój najsłodszy buziak" },
            note: {
                en: "Even a quick Burger King stop turns into my favorite memory when it's with you, my queen.",
                tr: "Seninle olunca sıradan bir Burger King molası bile en sevdiğim anıya dönüşüyor kraliçem.",
                pl: "Nawet szybki postój w Burger Kingu staje się moim ulubionym wspomnieniem, kiedy jestem z Tobą, moja królowo."
            }
        },
        {
            photo: "photos/memory6.jpg",
            emoji: "☀️",
            gradient: "linear-gradient(135deg, #38bdf8, #fb7185)",
            date: { en: "Memory #6", tr: "Anı #6", pl: "Wspomnienie nr 6" },
            caption: { en: "Sunny & Playful", tr: "Güneşli & Şımarık", pl: "Słonecznie i wesoło" },
            note: {
                en: "I love how we can just be goofy, happy, and completely ourselves together.",
                tr: "Birlikte bu kadar eğlenceli, mutlu ve tamamen kendimiz olabilmemizi çok seviyorum.",
                pl: "Uwielbiam to, że razem możemy się wygłupiać, być szczęśliwi i całkowicie sobą."
            }
        },
        {
            photo: "photos/memory7.jpg",
            emoji: "😘",
            gradient: "linear-gradient(135deg, #4c1d95, #ec4899)",
            date: { en: "Memory #7", tr: "Anı #7", pl: "Wspomnienie nr 7" },
            caption: { en: "A Kiss on Your Cheek", tr: "Yanağına Bir Öpücük", pl: "Buziak w policzek" },
            note: {
                en: "If I could freeze one moment forever, it would be kissing your cheek and never letting go.",
                tr: "Tek bir anı sonsuza kadar dondurabilseydim, yanağından öptüğüm o anı seçerdim.",
                pl: "Gdyby dało się zatrzymać na zawsze jedną chwilę, byłaby to ta, w której całuję Cię w policzek i już nigdy nie puszczam."
            }
        },
        {
            photo: "photos/memory8.jpg",
            emoji: "✨",
            gradient: "linear-gradient(135deg, #f472b6, #f59e0b)",
            date: { en: "Memory #8", tr: "Anı #8", pl: "Wspomnienie nr 8" },
            caption: { en: "Sun-Kissed Us", tr: "Güneşin Altında Biz", pl: "My, skąpani w słońcu" },
            note: {
                en: "Sunlight on your face, your head resting next to mine — pure perfection.",
                tr: "Yüzüne vuran güneş, başının omzuma yaslanışı — saf mükemmellik.",
                pl: "Słońce na Twojej twarzy, Twoja głowa oparta tuż przy mojej — czysta doskonałość."
            }
        },
        {
            photo: "photos/memory9.jpg",
            emoji: "🙈",
            gradient: "linear-gradient(135deg, #3b82f6, #ec4899)",
            date: { en: "Memory #9", tr: "Anı #9", pl: "Wspomnienie nr 9" },
            caption: { en: "Shy & Silly", tr: "Utangaç & Eğlenceli", pl: "Nieśmiało i wesoło" },
            note: {
                en: "Even when you hide your face, you're still the cutest person in the whole world to me.",
                tr: "Yüzünü sakladığında bile benim için dünyanın en tatlı insanısın.",
                pl: "Nawet kiedy chowasz twarz, jesteś dla mnie najsłodszą osobą na całym świecie."
            }
        },
        {
            photo: "photos/memory10.jpg",
            emoji: "💛",
            gradient: "linear-gradient(135deg, #facc15, #f43f5e)",
            date: { en: "Memory #10", tr: "Anı #10", pl: "Wspomnienie nr 10" },
            caption: { en: "Cozy & Close", tr: "Sıcacık & Yan Yana", pl: "Przytulnie i blisko" },
            note: {
                en: "Right next to you is my favorite place on earth. I love you more every single day, Hanna.",
                tr: "Senin hemen yanın dünyadaki en sevdiğim yer. Seni her geçen gün daha çok seviyorum Hanna.",
                pl: "Tuż obok Ciebie jest moje ulubione miejsce na ziemi. Z każdym dniem kocham Cię coraz bardziej, Haniu."
            }
        }
    ],

    // İlişki Zaman Çizelgesi (Güncel güne göre dinamik olarak optimize edildi)
    timeline: [
        {
            icon: "message-circle-heart",
            date: { en: "The First Spark", tr: "İlk Kıvılcım", pl: "Pierwsza iskra" },
            title: { en: "When Antalya met Glasgow", tr: "Antalya ile Glasgow'un kesişimi", pl: "Gdy Antalya spotkała Glasgow" },
            desc: {
                en: "From the very first message across 3,353 km, something felt different — warm, effortless, and real.",
                tr: "3.353 km öteden gelen daha ilk mesajda bile farklı bir şey vardı — sıcak, doğal ve gerçek.",
                pl: "Już od pierwszej wiadomości, mimo 3353 km, czuć było coś innego — ciepłego, naturalnego i prawdziwego."
            }
        },
        {
            icon: "heart",
            date: { en: "07 October 2025", tr: "07 Ekim 2025", pl: "7 października 2025" },
            title: { en: "Our Day — Kerem & Hanna", tr: "Bizim Günümüz — Kerem & Hanna", pl: "Nasz dzień — Kerem i Hanna" },
            desc: {
                en: "The official start of loving you every single second, from Antalya to Glasgow.",
                tr: "Antalya'dan Glasgow'a seni her saniye sevmenin resmi başlangıcı.",
                pl: "Oficjalny początek kochania Cię w każdej sekundzie, z Antalyi aż do Glasgow."
            }
        },
        {
            icon: "rose",
            date: { en: "14 February 2026", tr: "14 Şubat 2026", pl: "14 lutego 2026" },
            title: { en: "Our First Valentine's Day", tr: "İlk Sevgililer Günümüz", pl: "Nasze pierwsze walentynki" },
            desc: {
                en: "I built this little corner of the internet just to remind you that you are always in my heart.",
                tr: "Kalbimde her zaman yerin olduğunu hatırlatmak için internetin bu küçük köşesini senin için yaptım.",
                pl: "Ten mały zakątek internetu powstał tylko po to, by Ci przypominać, że zawsze jesteś w moim sercu."
            }
        },
        {
            icon: "wine",
            date: { en: "07 October 2026", tr: "07 Ekim 2026", pl: "7 października 2026" },
            title: { en: "Our 1st Anniversary", tr: "1. Yıldönümümüz", pl: "Nasza pierwsza rocznica" },
            desc: {
                en: "A whole year of love, late-night calls, laughter, and proving that 3,353 km is nothing against us.",
                tr: "Sevgi, gece sohbetleri, kahkahalar ve 3.353 km'nin bize hiçbir şey olmadığını kanıtlayan koca bir yıl.",
                pl: "Cały rok miłości, nocnych rozmów, śmiechu i dowodów na to, że 3353 km to dla nas nic."
            }
        },
        {
            icon: "gem",
            isToday: true,
            title: { en: "Today & Forever Ahead", tr: "Bugün ve Sonsuza Dek", pl: "Dziś i na zawsze" },
            desc: {
                en: "Still falling deeper in love with you every day — counting down until Antalya and Glasgow become 0 km.",
                tr: "Sana her geçen gün daha da derinden âşık oluyorum — Antalya ile Glasgow arası 0 km olana kadar gün sayıyoruz.",
                pl: "Z każdym dniem zakochuję się w Tobie coraz mocniej — i odliczam dni, aż między Antalyą a Glasgow będzie 0 km."
            }
        }
    ],

    // "Open When..." (Şu Zaman Aç) Mektupları
    openWhen: [
        {
            icon: "heart",
            title: { en: "Open when you miss me", tr: "Beni özlediğinde aç", pl: "Otwórz, gdy za mną tęsknisz" },
            sub: { en: "Tap to read", tr: "Okumak için dokun", pl: "Dotknij, aby przeczytać" },
            body: {
                en: "Close your eyes for five seconds and take a deep breath.\n\nRight now, wherever I am, I am missing you just as much. The miles between us are temporary, but what I feel for you is forever. Send me a text or call me — I'm always just one heartbeat away.",
                tr: "Beş saniyeliğine gözlerini kapat ve derin bir nefes al.\n\nŞu an nerede olursam olayım seni en az senin kadar özlüyorum. Aramızdaki kilometreler geçici ama sana hissettiklerim sonsuz. Bana yaz ya da ara — her zaman bir kalp atışı uzağındayım.",
                pl: "Zamknij oczy na pięć sekund i weź głęboki oddech.\n\nTeraz, gdziekolwiek jestem, tęsknię za Tobą tak samo mocno. Kilometry między nami są tymczasowe, ale to, co do Ciebie czuję, jest na zawsze. Napisz do mnie albo zadzwoń — zawsze jestem tylko o jedno uderzenie serca od Ciebie."
            }
        },
        {
            icon: "cloud-rain",
            title: { en: "Open when you're sad", tr: "Üzgün olduğunda aç", pl: "Otwórz, gdy Ci smutno" },
            sub: { en: "Tap to read", tr: "Okumak için dokun", pl: "Dotknij, aby przeczytać" },
            body: {
                en: "I hate that I can't wipe your tears in person right now, so let these words wrap around you like a hug.\n\nYou are stronger than whatever is hurting you today, and you never have to carry it alone. Tell me everything — I'm listening, and I'm always on your side.",
                tr: "Şu an yanında olup gözyaşlarını silememekten nefret ediyorum, bu yüzden bırak bu kelimeler sana sımsıkı sarılsın.\n\nBugün seni üzen her neyse ondan daha güçlüsün ve bunu asla tek başına taşımak zorunda değilsin. Bana her şeyi anlat — seni dinliyorum ve her zaman senin yanındayım.",
                pl: "Nie znoszę tego, że nie mogę teraz być obok i otrzeć Twoich łez, więc niech te słowa otulą Cię jak uścisk.\n\nJesteś silniejsza niż to, co Cię dziś boli, i nigdy nie musisz dźwigać tego sama. Opowiedz mi o wszystkim — słucham Cię i zawsze jestem po Twojej stronie."
            }
        },
        {
            icon: "moon",
            title: { en: "Open when you can't sleep", tr: "Uyuyamadığında aç", pl: "Otwórz, gdy nie możesz spać" },
            sub: { en: "Tap to read", tr: "Okumak için dokun", pl: "Dotknij, aby przeczytać" },
            body: {
                en: "Open our Stars (⭐) and look at them for a moment.\n\nWe are looking up at the exact same sky. Let your mind rest, breathe slowly, and imagine my arms around you keeping you safe and warm until morning. Sweet dreams, my love.",
                tr: "Yıldızlar (⭐) bölümünü aç ve bir anlığına yıldızlarımıza bak.\n\nAynı gökyüzünün altındayız. Zihnini dinlendir, yavaşça nefes al ve sabaha kadar seni güvende ve sıcacık tutan kollarımı hayal et. Tatlı rüyalar sevgilim.",
                pl: "Otwórz nasze Gwiazdy (⭐) i popatrz na nie przez chwilę.\n\nPatrzymy na dokładnie to samo niebo. Daj odpocząć myślom, oddychaj powoli i wyobraź sobie moje ramiona, w których do rana jest Ci bezpiecznie i ciepło. Słodkich snów, kochanie."
            }
        },
        {
            icon: "smile",
            title: { en: "Open when you need a smile", tr: "Gülümsemeye ihtiyacın olduğunda aç", pl: "Otwórz, gdy potrzebujesz uśmiechu" },
            sub: { en: "Tap to read", tr: "Okumak için dokun", pl: "Dotknij, aby przeczytać" },
            body: {
                en: "Reminder: You have the prettiest smile in the entire universe, and yes, I'm still completely obsessed with you (and your cute 🍑).\n\nNow go tap 'Send a Kiss' 10 times — doctor's orders!",
                tr: "Hatırlatma: Evrendeki en güzel gülümsemeye sahipsin ve evet, sana hâlâ deli gibi âşığım (ve o tatlı 🍑'na da).\n\nŞimdi gidip 10 kez 'Öpücük Gönder' butonuna bas — doktor tavsiyesi!",
                pl: "Przypomnienie: masz najpiękniejszy uśmiech w całym wszechświecie i tak, wciąż mam na Twoim punkcie absolutną obsesję (i na punkcie Twojej słodkiej 🍑 też).\n\nA teraz kliknij „Wyślij buziaka” 10 razy — zalecenie lekarza!"
            }
        },
        {
            icon: "plane",
            title: { en: "Open when distance feels hard", tr: "Mesafe zor geldiğinde aç", pl: "Otwórz, gdy odległość daje się we znaki" },
            sub: { en: "Tap to read", tr: "Okumak için dokun", pl: "Dotknij, aby przeczytać" },
            body: {
                en: "Long distance isn't easy, and it's okay to feel tired of waiting.\n\nEvery single day that passes is one day closer to never having to say goodbye at an airport again. You are worth every mile, every timezone, and every second of waiting.",
                tr: "Uzak mesafe kolay değil ve beklemekten yorulmuş hissetmen çok normal.\n\nGeçen her gün, bir daha hiç vedalaşmak zorunda kalmayacağımız güne bir adım daha yaklaştırıyor. Her kilometreye, her saat farkına ve beklediğim her saniyeye değersin.",
                pl: "Związek na odległość nie jest łatwy i masz prawo czuć się zmęczona czekaniem.\n\nKażdy mijający dzień przybliża nas do chwili, gdy już nigdy nie będziemy musieli żegnać się na lotnisku. Jesteś warta każdego kilometra, każdej strefy czasowej i każdej sekundy czekania."
            }
        },
        {
            icon: "infinity",
            title: { en: "Open to know how much I love you", tr: "Seni ne kadar sevdiğimi bilmek için aç", pl: "Otwórz, by wiedzieć, jak bardzo Cię kocham" },
            sub: { en: "Tap to read", tr: "Okumak için dokun", pl: "Dotknij, aby przeczytać" },
            body: {
                en: "More than all the stars in the sky, more than words could ever fit on this screen.\n\nI love who you are, how you make me feel, and the future I see when I look at you. Thank you for being mine, Hanna.",
                tr: "Gökyüzündeki tüm yıldızlardan daha fazla, bu ekrana sığabilecek tüm kelimelerden daha fazla.\n\nOlduğun kişiyi, bana hissettirdiklerini ve sana baktığımda gördüğüm geleceğimizi çok seviyorum. Benim olduğun için teşekkür ederim Hanna.",
                pl: "Bardziej niż wszystkie gwiazdy na niebie, bardziej, niż zdołają opisać słowa na tym ekranie.\n\nKocham to, kim jesteś, to, jak się przy Tobie czuję, i przyszłość, którą widzę, gdy na Ciebie patrzę. Dziękuję, że jesteś moja, Haniu."
            }
        }
    ]
};

// =========================================================================
// DICTIONARY (EN / TR / PL)
// =========================================================================
const I18N = {
    en: {
        pageTitle: "For You, Hanna ❤️",
        locale: "en-GB",
        heroTitle: "HANNA, I LOVE YOU",
        tapTree: "Tap the tree to light it up",
        waitTitle: "I’ll wait for you.",
        waitHint: "Tap anywhere on the card to continue",
        finalTitle: "I love you. Forever & Always.",
        lovingYouFor: "Loving you for",
        loveNote: "The distance between us doesn't diminish my love for you. On the contrary, it grows stronger every day. I believe that one day, when we are together, all these difficult days will be replaced by happiness.",
        tabOverview: "Love & Distance",
        tabOpenWhen: "Open When",
        tabMemories: "Memories",
        tabTimeline: "Our Story",
        reasonPrompt: "Tap below for a reason",
        reasonDefault: "Every little thing about you makes me fall in love all over again.",
        reasonBtn: "Why I Love You?",
        kissBtn: "Send a Kiss",
        voiceTitle: "Voice Note from Kerem",
        reunionLabel: "Next Reunion Countdown",
        reunionSoon: "Counting down to 0 km together ✈️❤️",
        reunionToday: "Today is the day we're together! 🎉❤️",
        openWhenIntro: "Tap any envelope whenever you need me close to you.",
        memoriesIntro: "Tap any Polaroid to flip it and read the hidden note behind it.",
        timelineIntro: "Every milestone that brought us closer.",
        replayBtn: "Replay",
        modalSign: "Always yours, Kerem",
        signature: "KEREM & HANNA · Since 07 Oct 2025",
        valToday: "Happy Valentine’s Day! It’s today. It’s us. ❤️",
        valCountdown: (d, h, m, s) => `Next Valentine’s Day in ${d}d · ${h}h · ${m}m · ${s}s`,
        counterFmt: (d, h, m, s) => `${d} days · ${h}h · ${m}m · ${s}s`,
        reunionFmt: (d, h, m, s) => `${d} days · ${h}h · ${m}m · ${s}s`,
        reasonBadge: (n, total) => `Reason #${n} of ${total}`,
        kissToast: (n) => `Kiss #${n} sent to Hanna!`,
        musicOn: "Music playing",
        musicOff: "Music paused",
        tapFirst: "Tap anywhere else first!",
        foreverToast: "Forever yours, Hanna",
        replayToast: "Replaying from the start",
        voiceFailed: "The voice note couldn't play right now, please try again",
        flipHint: "Tap to flip back",
        photoHint: "Add photo in /photos",
        todayLabel: (date, n) => `Today · ${date} (Day ${n})`,
        langToast: "Switched to English",
        labelLang: "Language",
        labelMusic: "Music",
        labelTree: "Light up the tree",
        labelTabs: "Love sections",
        labelVoice: "Play voice message",
        labelSecret: "Tap for a secret",
        labelClose: "Close letter",
        typing: [
            "No matter the distance…",
            "No matter the time…",
            "I’m still here. I’m still yours."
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
        pageTitle: "Senin İçin, Hanna ❤️",
        locale: "tr-TR",
        heroTitle: "HANNA, SENİ SEVİYORUM",
        tapTree: "Işıklarını yakmak için ağaca dokun",
        waitTitle: "Seni bekleyeceğim.",
        waitHint: "Devam etmek için karta dokun",
        finalTitle: "Seni seviyorum. Sonsuza dek.",
        lovingYouFor: "Seni sevdiğim süre",
        loveNote: "Aramızdaki mesafe sana olan sevgimi azaltmıyor; aksine her gün daha da büyütüyor. Bir gün yan yana geldiğimizde, tüm bu zor günlerin yerini mutluluğun alacağına inanıyorum.",
        tabOverview: "Aşk & Mesafe",
        tabOpenWhen: "Şu Zaman Aç",
        tabMemories: "Anılarımız",
        tabTimeline: "Hikâyemiz",
        reasonPrompt: "Bir sebep görmek için dokun",
        reasonDefault: "Seninle ilgili her küçük detay beni sana yeniden âşık ediyor.",
        reasonBtn: "Seni Neden Seviyorum?",
        kissBtn: "Öpücük Gönder",
        voiceTitle: "Kerem'den Sesli Mesaj",
        reunionLabel: "Buluşmamıza Kalan Süre",
        reunionSoon: "0 km olacağımız günü bekliyoruz ✈️❤️",
        reunionToday: "Bugün kavuşma günümüz! 🎉❤️",
        openWhenIntro: "Bana ihtiyaç duyduğun her an bir zarf seçip açabilirsin.",
        memoriesIntro: "Arkasındaki gizli notu okumak için herhangi bir Polaroid'e dokun.",
        timelineIntro: "Bizi birbirimize yaklaştıran her özel an.",
        replayBtn: "Başa Sar",
        modalSign: "Her zaman senin, Kerem",
        signature: "KEREM & HANNA · 07 Ekim 2025'ten Beri",
        valToday: "Sevgililer Günümüz Kutlu Olsun! Bugün bizim günümüz. ❤️",
        valCountdown: (d, h, m, s) => `Sonraki Sevgililer Günü'ne ${d}g · ${h}s · ${m}dk · ${s}sn`,
        counterFmt: (d, h, m, s) => `${d} gün · ${h}s · ${m}dk · ${s}sn`,
        reunionFmt: (d, h, m, s) => `${d} gün · ${h}s · ${m}dk · ${s}sn`,
        reasonBadge: (n, total) => `${total} Sebepten #${n}`,
        kissToast: (n) => `Hanna'ya #${n}. öpücük gönderildi!`,
        musicOn: "Müzik çalıyor",
        musicOff: "Müzik duraklatıldı",
        tapFirst: "Önce ekranda başka bir yere dokun!",
        foreverToast: "Sonsuza dek senin, Hanna",
        replayToast: "Baştan oynatılıyor",
        voiceFailed: "Sesli mesaj şu an çalınamadı, lütfen tekrar dene",
        flipHint: "Geri çevirmek için dokun",
        photoHint: "/photos klasörüne ekle",
        todayLabel: (date, n) => `Bugün · ${date} (${n}. Gün)`,
        langToast: "Türkçe'ye geçildi",
        labelLang: "Dil",
        labelMusic: "Müzik",
        labelTree: "Ağacın ışıklarını yak",
        labelTabs: "Sayfa bölümleri",
        labelVoice: "Sesli mesajı oynat",
        labelSecret: "Gizli mesaj için dokun",
        labelClose: "Mektubu kapat",
        typing: [
            "Mesafe ne olursa olsun…",
            "Zaman ne kadar geçerse geçsin…",
            "Ben hâlâ buradayım. Hâlâ seninim."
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
    },
    pl: {
        pageTitle: "Dla Ciebie, Haniu ❤️",
        locale: "pl-PL",
        heroTitle: "HANIU, KOCHAM CIĘ",
        tapTree: "Dotknij choinki, aby zapalić światełka",
        waitTitle: "Będę na Ciebie czekać.",
        waitHint: "Dotknij karty, aby przejść dalej",
        finalTitle: "Kocham Cię. Na zawsze.",
        lovingYouFor: "Kocham Cię już od",
        loveNote: "Odległość między nami nie osłabia mojej miłości do Ciebie. Wręcz przeciwnie, z każdym dniem ta miłość rośnie. Wierzę, że pewnego dnia, gdy będziemy razem, wszystkie te trudne dni ustąpią miejsca szczęściu.",
        tabOverview: "Miłość i odległość",
        tabOpenWhen: "Otwórz, gdy…",
        tabMemories: "Wspomnienia",
        tabTimeline: "Nasza historia",
        reasonPrompt: "Dotknij poniżej, aby poznać powód",
        reasonDefault: "Każdy najmniejszy szczegół w Tobie sprawia, że zakochuję się na nowo.",
        reasonBtn: "Dlaczego Cię kocham?",
        kissBtn: "Wyślij buziaka",
        voiceTitle: "Wiadomość głosowa od Kerema",
        reunionLabel: "Do naszego spotkania zostało",
        reunionSoon: "Odliczamy do 0 km między nami ✈️❤️",
        reunionToday: "Dziś jesteśmy razem! 🎉❤️",
        openWhenIntro: "Otwórz dowolną kopertę, kiedy tylko potrzebujesz mojej bliskości.",
        memoriesIntro: "Dotknij dowolnego zdjęcia, aby je odwrócić i przeczytać ukrytą notatkę.",
        timelineIntro: "Każda chwila, która nas do siebie zbliżyła.",
        replayBtn: "Od początku",
        modalSign: "Zawsze Twój, Kerem",
        signature: "KEREM & HANNA · Od 7 października 2025",
        valToday: "Szczęśliwych walentynek! To dziś. To my. ❤️",
        valCountdown: (d, h, m, s) => `Do walentynek: ${d} ${d === 1 ? "dzień" : "dni"} · ${h} h · ${m} min · ${s} s`,
        counterFmt: (d, h, m, s) => `${d} ${d === 1 ? "dnia" : "dni"} · ${h} h · ${m} min · ${s} s`,
        reunionFmt: (d, h, m, s) => `${d} ${d === 1 ? "dzień" : "dni"} · ${h} h · ${m} min · ${s} s`,
        todayLabel: (date, n) => `Dziś · ${date} (dzień ${n})`,
        reasonBadge: (n, total) => `Powód ${n} z ${total}`,
        kissToast: (n) => `Buziak nr ${n} leci do Hani!`,
        musicOn: "Muzyka gra",
        musicOff: "Muzyka wstrzymana",
        tapFirst: "Najpierw dotknij ekranu w innym miejscu!",
        foreverToast: "Na zawsze Twój, Haniu",
        replayToast: "Zaczynamy od początku",
        voiceFailed: "Nie udało się odtworzyć wiadomości, spróbuj ponownie",
        flipHint: "Dotknij, aby odwrócić",
        photoHint: "Dodaj zdjęcie do /photos",
        langToast: "Zmieniono język na polski",
        labelLang: "Język",
        labelMusic: "Muzyka",
        labelTree: "Zapal światełka na choince",
        labelTabs: "Sekcje strony",
        labelVoice: "Odtwórz wiadomość głosową",
        labelSecret: "Dotknij, aby odkryć sekret",
        labelClose: "Zamknij list",
        typing: [
            "Bez względu na odległość…",
            "Bez względu na czas…",
            "Wciąż tu jestem. Wciąż Twój."
        ],
        secrets: [
            "Sekret odkryty: Kerem kocha Hanię ponad wszystko 💍",
            "Ciekawostka: myślę o Tobie 24/7 💭❤️",
            "Nie mogę się doczekać, aż będzie nas dzielić 0 km ✈️💖"
        ],
        reasons: [
            "Bo Twój uśmiech rozświetla mój świat.",
            "Bo masz piękne oczy.",
            "Bo Twój głos to moja ulubiona melodia.",
            "Bo masz cudowne piersi (🙈).",
            "Bo masz słodką 🍑.",
            "Bo jesteś moją najlepszą przyjaciółką.",
            "Bo przy Tobie mogę być sobą.",
            "Bo wspierasz moje marzenia.",
            "Bo z Tobą nawet cisza jest przyjemna.",
            "Bo masz najlepsze serce na świecie.",
            "Bo patrzysz na mnie tak, jak nikt inny.",
            "Bo rozśmieszasz mnie jak nikt inny.",
            "Bo jesteś niesamowicie mądra.",
            "Bo jest w Tobie tyle ciepła.",
            "Bo tęsknię za Tobą w każdej sekundzie, gdy nie jesteśmy razem.",
            "Bo to Ty jesteś moim domem.",
            "Bo mamy żarty, które rozumiemy tylko my.",
            "Bo inspirujesz mnie, by stawać się lepszym człowiekiem.",
            "Bo Twoje uściski mnie leczą.",
            "Bo jesteś piękna w środku i na zewnątrz.",
            "Bo masz w sobie tyle pasji.",
            "Bo tak głęboko się troszczysz.",
            "Bo tworzymy zgrany duet.",
            "Bo uwielbiam, jak wymawiasz moje imię.",
            "Bo zwykłe dni zamieniasz w wyjątkowe.",
            "Bo jesteś urocza, nawet gdy się złościsz.",
            "Bo uwielbiam nasze długie nocne rozmowy.",
            "Bo ufam Ci bezgranicznie.",
            "Bo jesteś moją bezpieczną przystanią.",
            "Bo uwielbiam Twój styl.",
            "Bo rozumiesz mnie bez słów.",
            "Bo każda piosenka o miłości przypomina mi Ciebie.",
            "Bo gdy na Ciebie patrzę, czuję spokój.",
            "Bo jesteś taka czuła i delikatna.",
            "Bo jesteś silna.",
            "Bo nie wyobrażam sobie przyszłości bez Ciebie.",
            "Bo akceptujesz mnie takim, jaki jestem.",
            "Bo uwielbiam, jak trzymasz mnie za rękę.",
            "Bo Twoje szczęście jest moim szczęściem.",
            "Bo kochanie Ciebie to najłatwiejsza rzecz, jaką robię w życiu."
        ]
    }
};

// =========================================================================
// DOM ELEMENTS
// =========================================================================
const el = {
    s1: document.getElementById("s1"),
    s3: document.getElementById("s3"),
    s4: document.getElementById("s4"),
    tree: document.getElementById("tree"),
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
    festive: document.getElementById("festive"),
    starrySky: document.getElementById("starrySky"),
    canvas: document.getElementById("fx"),
    valCountdown: document.getElementById("valCountdown"),
    counterText: document.getElementById("counterText")
};

// =========================================================================
// STATE
// =========================================================================
// Saved choice first, then the phone's own language, then English.
function initialLang() {
    const saved = localStorage.getItem("hanna_lang");
    if (I18N[saved]) return saved;
    const preferred = (navigator.languages || [navigator.language]).map((code) => String(code).slice(0, 2).toLowerCase());
    return preferred.find((code) => I18N[code]) || "en";
}
let lang = initialLang();
let musicStarted = false;
let isPlaying = false;
let wasMusicPlayingBeforeVoice = false;
let intervalCounter = null;
let fireworksRunning = false;
let finalReached = false;
let typingAborted = false;
let kissCount = 0;
let secretIndex = 0;
let treeLit = false;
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
    [el.s1, el.s3, el.s4].forEach((stage) => {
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
// NEW YEAR NIGHT (sky, snow, lights)
// =========================================================================
function initStarrySky() {
    const starCount = window.innerWidth < 700 ? 40 : 80;
    for (let i = 0; i < starCount; i++) {
        const s = document.createElement("span");
        s.className = "star";
        const size = 1 + Math.random() * 1.4;
        s.style.width = `${size}px`;
        s.style.height = `${size}px`;
        s.style.left = `${Math.random() * 100}%`;
        s.style.top = `${Math.random() * 100}%`;
        s.style.setProperty("--dur", `${2.2 + Math.random() * 3.5}s`);
        s.style.setProperty("--delay", `${Math.random() * 4}s`);
        el.starrySky.appendChild(s);
    }
    for (let i = 0; i < 2; i++) {
        const shoot = document.createElement("span");
        shoot.className = "shooting-star";
        shoot.style.left = `${40 + Math.random() * 60}%`;
        shoot.style.top = `${5 + Math.random() * 35}%`;
        shoot.style.animationDelay = `${i * 3.2 + Math.random() * 2}s`;
        el.starrySky.appendChild(shoot);
    }
}
initStarrySky();

// Snow, also used by the Christmas surprise (christmas.js)
function makeSnow(parent, count) {
    for (let i = 0; i < count; i++) {
        const flake = document.createElement("span");
        flake.className = "snowflake";
        flake.style.left = `${Math.random() * 100}%`;
        const size = 2 + Math.random() * 5;
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        flake.style.opacity = 0.25 + Math.random() * 0.5;
        flake.style.animationDuration = `${11 + Math.random() * 12}s`;
        flake.style.animationDelay = `${-Math.random() * 23}s`;
        parent.appendChild(flake);
    }
}

// String of lights along the top of the screen
function initFestive() {
    const bulbs = Math.max(9, Math.round(window.innerWidth / 34));
    for (let i = 0; i < bulbs; i++) {
        const bulb = document.createElement("i");
        bulb.className = "bulb";
        const x = (i + 0.5) / bulbs;
        bulb.style.left = `${x * 100}%`;
        // The wire hangs in two arcs, like the .wire border in style.css
        bulb.style.top = `${26 * Math.sqrt(1 - ((x * 2) % 1 * 2 - 1) ** 2)}px`;
        el.festive.appendChild(bulb);
    }
    makeSnow(el.festive, window.innerWidth < 700 ? 26 : 45);
}
initFestive();

// =========================================================================
// LANGUAGE SWITCHER (TR / EN / PL)
// =========================================================================
function applyLanguage() {
    const dict = t();
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;
    el.langBtn.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.getAttribute("data-i18n");
        if (dict[key] && typeof dict[key] === "string") {
            node.textContent = dict[key];
        }
    });

    document.querySelectorAll("[data-i18n-label]").forEach((node) => {
        const label = dict[node.getAttribute("data-i18n-label")];
        node.setAttribute("aria-label", label);
        if (node.title) node.title = label;
    });

    el.signature.textContent = dict.signature;
    el.cityA.textContent = CONFIG.cityA[lang];
    el.cityB.textContent = CONFIG.cityB[lang];
    el.distanceKm.textContent = `${CONFIG.distanceKm.toLocaleString(dict.locale)} km`;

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
    const btn = e.target.closest("[data-lang]");
    if (!btn || btn.dataset.lang === lang) return;
    lang = btn.dataset.lang;
    localStorage.setItem("hanna_lang", lang);
    applyLanguage();
    toast(t().langToast, 1800);
});

// =========================================================================
// TOUCH HEARTS
// =========================================================================
function spawnTouchHeart(x, y, emoji) {
    const node = document.createElement("span");
    node.className = "touchHeart";
    if (emoji) node.textContent = emoji;
    else node.innerHTML = icon("heart");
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
    el.musicBtn.innerHTML = icon(isPlaying ? "volume-2" : "volume-x");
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
// STAGE 1: NEW YEAR TREE (tap lights it up, then the page opens)
// =========================================================================
function lightTree() {
    if (treeLit) return;
    treeLit = true;

    el.tree.classList.add("lit");
    el.whoosh.currentTime = 0;
    el.whoosh.play().catch(() => {});
    startMusic();

    setTimeout(() => {
        startTypingStage();
    }, 1900);
}

el.tree.addEventListener("click", lightTree);
el.tree.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        lightTree();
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

async function startTypingStage() {
    finalReached = false;
    typingAborted = false;
    showStage(el.s3);
    await runTyping();
    if (!typingAborted && !finalReached) {
        setTimeout(() => {
            if (!finalReached) goFinal();
        }, 900);
    }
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
// "50 days · 22h · 13m · 05s" becomes four columns: a large number over its unit.
function renderCounter(node, text) {
    const parts = text.split(" · ").map((part) => part.match(/^(\d+)\s*(.+)$/));
    if (node.children.length !== parts.length) {
        node.innerHTML = parts.map(() => `<span class="unit"><b></b> <i></i></span>`).join(" ");
    }
    parts.forEach(([, number, unit], i) => {
        const [numberNode, unitNode] = node.children[i].children;
        if (numberNode.textContent !== number) numberNode.textContent = number;
        if (unitNode.textContent !== unit) unitNode.textContent = unit;
    });
}

function updateLoveCounterOnce() {
    const now = new Date();
    const diff = Math.max(0, now - CONFIG.loveStart);
    const sec = Math.floor(diff / 1000);
    const days = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    renderCounter(el.counterText, t().counterFmt(days, pad(hours), pad(mins), pad(secs)));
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
    renderCounter(el.reunionCountdown, t().reunionFmt(days, pad(hours), pad(mins), pad(secs)));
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
    treeLit = false;
    finalReached = false;
    typingAborted = true;
    el.tree.classList.remove("lit");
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
// The card is hidden in index.html and only revealed once the recording is found.
function showVoiceCard() {
    if (!el.voiceAudio.error) el.voiceCard.hidden = false;
}

el.voiceAudio.addEventListener("loadedmetadata", showVoiceCard);

el.voiceAudio.addEventListener("error", () => {
    el.voiceCard.hidden = true;
    stopVoiceUI();
});

el.voiceAudio.src = CONFIG.voiceFile;

// iPhones may not preload audio (e.g. Low Power Mode), so also ask the server directly.
fetch(CONFIG.voiceFile, { method: "HEAD", cache: "no-cache" })
    .then((res) => {
        if (res.ok) showVoiceCard();
    })
    .catch(() => {});

function formatAudioTime(sec) {
    if (!Number.isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${pad(s)}`;
}

function stopVoiceUI() {
    el.voiceCard.classList.remove("playing");
    el.voicePlayBtn.innerHTML = icon("play");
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
            el.voicePlayBtn.innerHTML = icon("pause");
        } catch (err) {
            stopVoiceUI();
            // AbortError only means pause was tapped before playback began.
            if (err.name !== "AbortError") toast(t().voiceFailed, 3500);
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
            <span class="mini-env-icon">${icon(item.icon)}</span>
            <span class="mini-env-title">${item.title[lang]}</span>
            <span class="mini-env-sub">${item.sub[lang]}</span>
        `;
        card.addEventListener("click", () => openLetterModal(item));
        el.openWhenGrid.appendChild(card);
    });
}

let modalOpener = null;

function openLetterModal(item) {
    el.modalIcon.innerHTML = icon(item.icon);
    el.modalTitle.textContent = item.title[lang];
    el.modalBody.textContent = item.body[lang];
    el.letterModal.classList.add("show");
    el.letterModal.setAttribute("aria-hidden", "false");
    modalOpener = document.activeElement;
    el.modalClose.focus({ preventScroll: true });
    spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.4, 0.7);
}

function closeLetterModal() {
    if (!el.letterModal.classList.contains("show")) return;
    el.letterModal.classList.remove("show");
    if (modalOpener) modalOpener.focus({ preventScroll: true });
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
                        <img src="${mem.photo}" alt="${mem.caption[lang]}" loading="lazy" decoding="async"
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
    const todayFormatted = now.toLocaleDateString(t().locale, {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    CONFIG.timeline.forEach((item) => {
        const dateLabel = item.isToday
            ? t().todayLabel(todayFormatted, totalDays)
            : item.date[lang];

        const row = document.createElement("div");
        row.className = "timeline-item";
        row.innerHTML = `
            <div class="timeline-dot">${icon(item.icon)}</div>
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
const HEART = new Path2D("M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.500 3c1.740 0 3.410.81 4.500 2.090C13.090 3.810 14.760 3 16.500 3 19.580 3 22 5.420 22 8.500c0 3.780-3.400 6.860-8.550 11.540z");
const calmMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
            color: ["#e9cf97", "#c9455f", "#8e1f3b"][Math.floor(Math.random() * 3)],
            behavior: "burst"
        });
    }
}

function spawnRainHeart() {
    particles.push({
        x: Math.random() * (W / dpr),
        y: -20,
        vx: 0,
        vy: 1 + Math.random() * 1.7,
        life: 1.0,
        decay: 0,
        type: "heart",
        size: 8 + Math.random() * 10,
        color: ["#e9cf97", "#c9455f", "#8e1f3b"][Math.floor(Math.random() * 3)],
        behavior: "rain",
        wobble: Math.random() * Math.PI * 2
    });
}

function startHeartFireworks() {
    if (fireworksRunning || calmMotion.matches) return;
    fireworksRunning = true;
    el.canvas.classList.add("show");
    resize();

    function loop() {
        ctx.clearRect(0, 0, W / dpr, H / dpr);

        const isMobile = window.innerWidth < 800;
        if (Math.random() < (isMobile ? 0.025 : 0.05) && particles.length < 160) {
            spawnRainHeart();
        }
        if (Math.random() < (isMobile ? 0.002 : 0.004) && particles.length < 140) {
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

            ctx.globalAlpha = p.behavior === "rain" ? 0.32 : Math.max(0, p.life);
            ctx.fillStyle = p.color;

            if (p.type === "text") {
                ctx.font = `600 ${p.size}px "Cormorant Garamond", serif`;
                ctx.fillText(p.text, p.x, p.y);
            } else {
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.scale(p.size / 24, p.size / 24);
                ctx.fill(HEART);
                ctx.restore();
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
applyLanguage();
setInterval(updateValCountdown, 1000);
