// =========================================================================
// HER GÜN DÖNMEK İÇİN: günün kelimesi ve birlikte büyüyen çiçek
// script.js'ten sonra yüklenir; lang, toast(), spawnHeartBurst() oradan gelir.
// =========================================================================
(() => {
    // Kelimeler sırayla bir gün Türkçe, bir gün Lehçe gösterilir. Buradan ekleyebilirsin.
    // say: diğer dillerde yaklaşık okunuş, mean: anlamı
    const word = (text, sayEn, sayTr, sayPl, en, tr, pl) =>
        ({ text, say: { en: sayEn, tr: sayTr, pl: sayPl }, mean: { en, tr, pl } });
    const WORDS = {
        tr: [
            word("Seni seviyorum", "seh-NEE seh-vee-YOR-oom", "", "se-NI se-wi-JO-rum", "I love you", "Seni seviyorum", "Kocham Cię"),
            word("Seni özledim", "seh-NEE urz-leh-DEEM", "", "se-NI yz-le-DIM", "I miss you", "Seni özledim", "Tęsknię za Tobą"),
            word("Canım", "jah-NUHM", "", "dża-NYM", "My dear, literally “my soul”", "Canım", "Kochana, dosłownie „moja duszo”"),
            word("Aşkım", "ahsh-KUHM", "", "asz-KYM", "My love", "Aşkım", "Kochanie"),
            word("İyi geceler", "ee-YEE geh-jeh-LEHR", "", "i-JI ge-dże-LER", "Good night", "İyi geceler", "Dobranoc"),
            word("Günaydın", "gur-nigh-DUHN", "", "gün-aj-DYN", "Good morning", "Günaydın", "Dzień dobry"),
            word("Güzelim", "gur-zeh-LEEM", "", "gü-ze-LIM", "My beautiful", "Güzelim", "Moja piękna"),
            word("Yanımda ol", "yah-nuhm-DAH ol", "", "ja-nym-DA ol", "Be by my side", "Yanımda ol", "Bądź przy mnie"),
            word("İyi ki varsın", "ee-YEE kee VAR-suhn", "", "i-JI ki WAR-syn", "I'm so glad you exist", "İyi ki varsın", "Dobrze, że jesteś"),
            word("Sarıl bana", "sah-RUHL bah-NAH", "", "sa-RYL ba-NA", "Hug me", "Sarıl bana", "Przytul mnie")
        ],
        pl: [
            word("Kocham Cię", "KOH-hahm cheh", "KO-ham çye", "", "I love you", "Seni seviyorum", "Kocham Cię"),
            word("Tęsknię za Tobą", "TENSK-nyeh zah TOH-bohm", "TENSK-nye za TO-bom", "", "I miss you", "Seni özledim", "Tęsknię za Tobą"),
            word("Kochanie", "koh-HAH-nyeh", "ko-HA-nye", "", "Darling", "Sevgilim", "Kochanie"),
            word("Skarbie", "SKAR-byeh", "SKAR-bye", "", "Sweetheart, literally “treasure”", "Tatlım, kelime anlamı “hazinem”", "Skarbie"),
            word("Dobranoc", "doh-BRAH-nots", "dob-RA-nots", "", "Good night", "İyi geceler", "Dobranoc"),
            word("Dzień dobry", "jen DOH-bri", "cen DOB-rı", "", "Good morning", "Günaydın", "Dzień dobry"),
            word("Buziaki", "boo-JAH-kee", "bu-JA-ki", "", "Kisses", "Öpücükler", "Buziaki"),
            word("Przytul mnie", "PSHIH-tool mnyeh", "PŞI-tul mnye", "", "Hug me", "Sarıl bana", "Przytul mnie"),
            word("Jesteś piękna", "YES-tesh PYENK-nah", "YES-teş PYENK-na", "", "You are beautiful", "Çok güzelsin", "Jesteś piękna"),
            word("Na zawsze", "nah ZAHV-sheh", "na ZAF-şe", "", "Forever", "Sonsuza dek", "Na zawsze")
        ]
    };

    const PETALS = 12; // bir çiçek kaç günde tamamlanır

    const TEXT = {
        en: {
            wordTitle: "Word of the day", tr: "Turkish", pl: "Polish", listen: "Listen",
            noVoice: "This phone has no voice for that language. Try the spelling below the word.",
            flowerTitle: "Our flower",
            petals: (n) => `${n} of ${PETALS} petals. A new one opens each day you visit.`,
            bloomed: "In full bloom. Come back tomorrow to start the next one.",
            garden: (n) => `Flowers we have grown: ${n}`
        },
        tr: {
            wordTitle: "Günün kelimesi", tr: "Türkçe", pl: "Lehçe", listen: "Dinle",
            noVoice: "Bu telefonda o dilin sesi yok. Kelimenin altındaki okunuşa bakabilirsin.",
            flowerTitle: "Bizim çiçeğimiz",
            petals: (n) => `${PETALS} yaprağın ${n} tanesi açtı. Uğradığın her gün bir yenisi açılır.`,
            bloomed: "Çiçek tam açtı. Yarın gel, yenisine başlayalım.",
            garden: (n) => `Birlikte büyüttüğümüz çiçekler: ${n}`
        },
        pl: {
            wordTitle: "Słowo dnia", tr: "po turecku", pl: "po polsku", listen: "Posłuchaj",
            noVoice: "Ten telefon nie ma głosu w tym języku. Zobacz wymowę pod słowem.",
            flowerTitle: "Nasz kwiat",
            petals: (n) => `Płatki: ${n} z ${PETALS}. Każdego dnia, gdy tu zajrzysz, otwiera się nowy.`,
            bloomed: "Kwiat w pełni rozkwitł. Wróć jutro, zaczniemy następny.",
            garden: (n) => `Kwiaty, które razem wyhodowaliśmy: ${n}`
        }
    };
    const tx = () => TEXT[lang] || TEXT.en;
    const pick = (texts) => texts[lang] || texts.en;

    function make(tag, className, parent, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        if (parent) parent.appendChild(node);
        return node;
    }

    // Cihazın yerel tarihine göre gün numarası
    function dayNumber() {
        const now = new Date();
        return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    }

    // Ziyaret edilen farklı günler
    function visit() {
        let days = [];
        try {
            const saved = JSON.parse(localStorage.getItem("hanna_visits"));
            if (Array.isArray(saved)) days = saved;
        } catch { /* bozuk kayıt: baştan başla */ }
        const today = dayNumber();
        if (!days.includes(today)) {
            days.push(today);
            localStorage.setItem("hanna_visits", JSON.stringify(days));
        }
        return days.length;
    }

    const overview = document.getElementById("tab-overview");
    const before = overview.querySelector(".x-clocks") || overview.querySelector(".distance-card");

    // --- Günün kelimesi ---
    const wordCard = make("div", "d-card");
    overview.insertBefore(wordCard, before);
    const wordHeading = make("small", "d-heading", wordCard);
    const wordText = make("strong", "d-word", wordCard);
    const wordSay = make("span", "d-say", wordCard);
    const wordMean = make("p", "d-mean", wordCard);
    const listen = make("button", "btn-soft", wordCard);
    listen.type = "button";
    make("span", "", listen).innerHTML = icon("volume-2");
    const listenLabel = make("span", "", listen);

    function todaysWord() {
        const day = dayNumber();
        const code = day % 2 === 0 ? "tr" : "pl";
        const list = WORDS[code];
        return { code, entry: list[Math.floor(day / 2) % list.length] };
    }

    function renderWord() {
        const { code, entry } = todaysWord();
        wordHeading.textContent = `${tx().wordTitle} · ${tx()[code]}`;
        wordText.textContent = entry.text;
        wordText.lang = code;
        const say = entry.say[lang] ?? entry.say.en;
        wordSay.textContent = say ? `[ ${say} ]` : "";
        const mean = pick(entry.mean);
        wordMean.textContent = mean === entry.text ? "" : mean;
        listenLabel.textContent = tx().listen;
    }

    // Telefonlarda ses listesi sonradan yüklenir: önceden istenir, tıklanınca hazır olur.
    const synth = window.speechSynthesis;
    if (synth) synth.getVoices();
    let speech = null; // Safari konuşma bitmeden nesneyi silmesin diye dışarıda tutulur

    listen.addEventListener("click", () => {
        const { code, entry } = todaysWord();
        const voices = synth ? synth.getVoices() : [];
        const voice = voices.find((v) => v.lang.toLowerCase().startsWith(code));
        // Ses listesi boşsa henüz yüklenmemiş olabilir; yine de denenir.
        if (!synth || !window.SpeechSynthesisUtterance || (voices.length && !voice)) {
            toast(tx().noVoice, 3500);
            return;
        }
        if (synth.speaking || synth.pending) synth.cancel();
        speech = new SpeechSynthesisUtterance(entry.text);
        speech.lang = code === "tr" ? "tr-TR" : "pl-PL";
        if (voice) speech.voice = voice;
        speech.rate = 0.85;

        // Kelime duyulsun diye müzik kısa süre durur, sonra kaldığı yerden devam eder.
        const song = document.getElementById("song");
        const resume = !song.paused;
        if (resume) song.pause();
        let ended = false;
        const finish = () => {
            if (ended) return;
            ended = true;
            clearTimeout(limit);
            listen.classList.remove("speaking");
            if (resume) song.play().catch(() => {});
        };
        const limit = setTimeout(finish, 7000);
        const current = speech;
        current.onend = finish;
        current.onerror = (e) => {
            finish();
            if (e.error !== "canceled" && e.error !== "interrupted") toast(tx().noVoice, 3500);
        };
        listen.classList.add("speaking");
        synth.speak(current);
    });

    // --- Birlikte büyüyen çiçek ---
    const flowerCard = make("div", "d-card");
    overview.insertBefore(flowerCard, before);
    const flowerHeading = make("small", "d-heading", flowerCard);

    const NS = "http://www.w3.org/2000/svg";
    function shape(tag, attributes, parent) {
        const node = document.createElementNS(NS, tag);
        Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
        parent.appendChild(node);
        return node;
    }
    const svg = shape("svg", { viewBox: "0 0 200 220", class: "d-flower", "aria-hidden": "true" }, flowerCard);
    shape("path", { d: "M100 90 C 96 140, 108 170, 100 215", class: "d-stem" }, svg);
    shape("path", { d: "M101 170 C 130 140, 160 150, 165 152 C 150 180, 120 182, 101 170 Z", class: "d-leaf" }, svg);
    shape("path", { d: "M101 190 C 75 165, 45 172, 38 175 C 55 200, 85 203, 101 190 Z", class: "d-leaf" }, svg);
    const petals = Array.from({ length: PETALS }, (_, i) => {
        const turn = shape("g", { transform: `rotate(${(360 / PETALS) * i} 100 90)` }, svg);
        return shape("ellipse", { cx: 100, cy: 50, rx: 15, ry: 36, class: "d-petal" }, turn);
    });
    shape("circle", { cx: 100, cy: 90, r: 20, class: "d-heart" }, svg);

    const flowerNote = make("p", "d-mean", flowerCard);
    const flowerGarden = make("small", "d-say", flowerCard);
    let visits = visit();

    function renderFlower() {
        // 12. günde tam açar, 13. günde yeni çiçek başlar
        const open = ((visits - 1) % PETALS) + 1;
        const finished = Math.floor(visits / PETALS);
        petals.forEach((petal, i) => petal.classList.toggle("open", i < open));
        flowerHeading.textContent = tx().flowerTitle;
        flowerNote.textContent = open === PETALS ? tx().bloomed : tx().petals(open);
        flowerGarden.textContent = finished ? `${tx().garden(finished)}` : "";
    }

    function renderAll() {
        renderWord();
        renderFlower();
    }
    renderAll();
    document.getElementById("langBtn").addEventListener("click", renderAll);
    // Sayfa gece yarısından sonra açık kalırsa ya da geri dönülürse gün yenilenir.
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) return;
        visits = visit();
        renderAll();
    });
})();
