// =========================================================================
// EK ÖZELLİKLER: yeni yıl mesajları, iki şehrin saati, takımyıldızı, kazı kazan
// script.js'ten sonra yüklenir; CONFIG, lang, t(), toast() oradan gelir.
// =========================================================================

// Yeni yıl mesajlarını ve planları BURADAN düzenle.
const EXTRAS = {
    newYear: [
        {
            // 1 Ocak 2027 00:00 Antalya (UTC+3)
            unlockAt: Date.parse("2027-01-01T00:00:00+03:00"),
            icon: "sparkles",
            title: { en: "Midnight in Antalya", tr: "Antalya'da gece yarısı", pl: "Północ w Antalyi" },
            body: {
                en: "It's already 2027 where I am, and my first thought of the new year is you.\n\nYou're still in last year for three more hours, so wait for me there. I have one more thing to tell you at your midnight.",
                tr: "Burada 2027 başladı bile ve yeni yılda aklıma gelen ilk şey sensin.\n\nSen üç saat daha eski yıldasın, orada beni bekle. Senin gece yarında sana söyleyeceğim bir şey daha var.", pl: "U mnie jest już 2027 rok i moja pierwsza myśl w nowym roku to Ty.\n\nTy jesteś jeszcze trzy godziny w starym roku, więc poczekaj tam na mnie. O Twojej północy powiem Ci jeszcze jedną rzecz."
            }
        },
        {
            // 1 Ocak 2027 00:00 Glasgow (UTC+0)
            unlockAt: Date.parse("2027-01-01T00:00:00+00:00"),
            icon: "wine",
            title: { en: "Midnight in Glasgow", tr: "Glasgow'da gece yarısı", pl: "Północ w Glasgow" },
            body: {
                en: "Happy New Year, Hanna. Now we're in the same year again.\n\nThis is the year I get to hold you. Until then, this is my midnight kiss. 💋",
                tr: "Mutlu yıllar Hanna. Artık yine aynı yıldayız.\n\nBu yıl sana sarılacağım yıl. O güne kadar bu da gece yarısı öpücüğüm. 💋", pl: "Szczęśliwego Nowego Roku, Haniu. Znowu jesteśmy w tym samym roku.\n\nW tym roku Cię przytulę. A do tego czasu to jest mój pocałunek o północy. 💋"
            }
        }
    ],
    // Her açılışta bu listeden üç plan çıkar; hepsi bitmeden aynısı tekrar gelmez.
    plans: [
        { icon: "heart-handshake", en: "The longest hug at the airport. No rushing.", tr: "Havalimanında en uzun sarılma. Acele yok.", pl: "Najdłuższy uścisk na lotnisku. Bez pośpiechu." },
        { icon: "coffee", en: "I make you breakfast and you judge it honestly.", tr: "Sana kahvaltı hazırlıyorum, sen de dürüstçe puan veriyorsun.", pl: "Robię Ci śniadanie, a Ty oceniasz je szczerze." },
        { icon: "sunset", en: "We watch a sunset together, on the same side of the sky.", tr: "Gün batımını birlikte izliyoruz, gökyüzünün aynı tarafında.", pl: "Oglądamy razem zachód słońca, po tej samej stronie nieba." },
        { icon: "clapperboard", en: "Movie night. You pick, I pretend I don't fall asleep.", tr: "Film gecesi. Filmi sen seçiyorsun, ben uyumuyormuş gibi yapıyorum.", pl: "Wieczór filmowy. Ty wybierasz, ja udaję, że nie zasypiam." },
        { icon: "camera", en: "A new photo for our stars.", tr: "Yıldızlarımıza yeni bir fotoğraf ekliyoruz.", pl: "Robimy nowe zdjęcie do naszych gwiazd." },
        { icon: "music", en: "A slow dance in the room, to our song.", tr: "Odanın ortasında, şarkımızla yavaş bir dans.", pl: "Wolny taniec w pokoju, do naszej piosenki." },
        { icon: "waves", en: "Barefoot by the sea in Antalya, shoes in our hands.", tr: "Antalya'da deniz kenarında yalın ayak yürüyoruz, ayakkabılar elimizde.", pl: "Spacer boso brzegiem morza w Antalyi, z butami w rękach." },
        { icon: "umbrella", en: "You show me Glasgow in the rain, under one umbrella.", tr: "Bana yağmurda Glasgow'u gezdiriyorsun, tek şemsiyenin altında.", pl: "Pokazujesz mi Glasgow w deszczu, pod jednym parasolem." },
        { icon: "chef-hat", en: "We make pierogi. Mine come out crooked, we eat them anyway.", tr: "Birlikte pierogi yapıyoruz. Benimkiler yamuk oluyor, yine de yiyoruz.", pl: "Lepimy pierogi. Moje wychodzą krzywe, ale i tak je zjadamy." },
        { icon: "soup", en: "I cook you a Turkish dinner, and you learn to say “afiyet olsun”.", tr: "Sana Türk yemekleri pişiriyorum, sen de “afiyet olsun” demeyi öğreniyorsun.", pl: "Gotuję Ci turecką kolację, a Ty uczysz się mówić „afiyet olsun”." },
        { icon: "telescope", en: "We lie on our backs and find our own constellation.", tr: "Sırtüstü uzanıp kendi takımyıldızımızı arıyoruz.", pl: "Leżymy na plecach i szukamy naszego własnego gwiazdozbioru." },
        { icon: "gamepad-2", en: "Game night. The loser gives the winner a massage.", tr: "Oyun gecesi. Kaybeden, kazanana masaj yapıyor.", pl: "Wieczór gier. Przegrany robi masaż zwycięzcy." },
        { icon: "ice-cream-cone", en: "Two ice creams, and you still steal half of mine.", tr: "İki dondurma alıyoruz, sen yine de benimkinin yarısını yiyorsun.", pl: "Dwa lody, a Ty i tak podkradasz połowę mojego." },
        { icon: "map", en: "A day with no plan. We get lost and call it an adventure.", tr: "Plansız bir gün. Kayboluyoruz ve adına macera diyoruz.", pl: "Dzień bez planu. Gubimy się i nazywamy to przygodą." },
        { icon: "flower-2", en: "I bring you flowers for no reason at all.", tr: "Hiçbir sebep yokken sana çiçek getiriyorum.", pl: "Przynoszę Ci kwiaty zupełnie bez okazji." },
        { icon: "mic", en: "Karaoke in the car, all the wrong words, full volume.", tr: "Arabada karaoke. Sözler yanlış, ses sonuna kadar açık.", pl: "Karaoke w samochodzie. Słowa pomylone, głośność na maksa." },
        { icon: "snowflake", en: "A walk in the snow, your hand warm in my pocket.", tr: "Karda yürüyoruz, elin cebimde ısınıyor.", pl: "Spacer po śniegu, a Twoja dłoń grzeje się w mojej kieszeni." },
        { icon: "ferris-wheel", en: "A Ferris wheel, and a kiss right at the top.", tr: "Dönme dolaba biniyoruz ve tam tepede bir öpücük.", pl: "Diabelski młyn i pocałunek na samym szczycie." },
        { icon: "puzzle", en: "A thousand-piece puzzle and a whole lazy Sunday.", tr: "Bin parçalık bir yapboz ve koca bir tembel pazar günü.", pl: "Puzzle z tysiąca elementów i cała leniwa niedziela." },
        { icon: "popcorn", en: "A blanket, popcorn and a series we promise not to finish alone.", tr: "Battaniye, patlamış mısır ve ayrı ayrı bitirmeyeceğimize söz verdiğimiz bir dizi.", pl: "Koc, popcorn i serial, którego obiecujemy nie kończyć osobno." },
        { icon: "tent", en: "One night in a tent, far from every screen.", tr: "Bir gece çadırda, bütün ekranlardan uzakta.", pl: "Jedna noc pod namiotem, z dala od wszystkich ekranów." },
        { icon: "palette", en: "We paint each other's portrait. Laughing is allowed.", tr: "Birbirimizin portresini çiziyoruz. Gülmek serbest.", pl: "Malujemy nawzajem swoje portrety. Śmiać się wolno." },
        { icon: "bike", en: "A bike ride with a picnic waiting at the end.", tr: "Bisiklete biniyoruz, yolun sonunda piknik var.", pl: "Przejażdżka rowerowa, a na końcu piknik." },
        { icon: "cake", en: "We bake a cake and celebrate every birthday we missed.", tr: "Bir pasta yapıp ayrı geçen bütün doğum günlerini kutluyoruz.", pl: "Pieczemy tort i świętujemy wszystkie urodziny, które spędziliśmy osobno." },
        { icon: "tree-palm", en: "We pick our next trip with a finger on the map.", tr: "Parmağımızı haritaya koyup bir sonraki tatilimizi seçiyoruz.", pl: "Wybieramy następną podróż palcem na mapie." },
        { icon: "shopping-bag", en: "You choose my outfit for a day, and I wear it proudly.", tr: "Bir günlüğüne kıyafetimi sen seçiyorsun, ben de gururla giyiyorum.", pl: "Wybierasz mi strój na cały dzień, a ja noszę go z dumą." },
        { icon: "footprints", en: "A long night walk with nowhere to be.", tr: "Uzun bir gece yürüyüşü, yetişmemiz gereken hiçbir yer yok.", pl: "Długi nocny spacer, donikąd się nie spiesząc." }
    ]
};

(() => {
    const TEXT = {
        en: {
            nyTitle: "New Year, twice", nyOpen: "Tap to open", nyLocked: "Opens in",
            you: "Your time", me: "My time", day: "Daytime", night: "Night", dusk: "Twilight",
            tabStars: "Stars", starsIntro: "Tap the stars to light them up. Our memories are hiding behind them.",
            starsDone: "H ♥ K. Written in our own sky.", starsReset: "Dim the stars",
            tabNewYear: "New Year", newYearIntro: "Letters and surprises just for the holidays. Each one opens when its time comes.",
            tabPlans: "Plans", plansIntro: "Scratch each card to see what we'll do when we meet.",
            scratch: "Scratch me", newCards: "Three new cards"
        },
        tr: {
            nyTitle: "İki kez yeni yıl", nyOpen: "Açmak için dokun", nyLocked: "Açılmasına kalan:",
            you: "Sende saat", me: "Bende saat", day: "Gündüz", night: "Gece", dusk: "Alacakaranlık",
            tabStars: "Yıldızlar", starsIntro: "Yıldızlara dokunup yak. Anılarımız onların arkasında saklı.",
            starsDone: "H ♥ K. Kendi gökyüzümüze yazıldı.", starsReset: "Yıldızları söndür",
            tabNewYear: "Yılbaşı", newYearIntro: "Yılbaşına özel mektuplar ve sürprizler. Zamanı gelen açılır.",
            tabPlans: "Planlar", plansIntro: "Kavuşunca ne yapacağımızı görmek için kartları kazı.",
            scratch: "Beni kazı", newCards: "Üç yeni kart"
        },
        pl: {
            nyTitle: "Dwa razy Nowy Rok", nyOpen: "Dotknij, aby otworzyć", nyLocked: "Otworzy się za",
            you: "Twój czas", me: "Mój czas", day: "Dzień", night: "Noc", dusk: "Zmierzch",
            tabStars: "Gwiazdy", starsIntro: "Dotykaj gwiazd, żeby je zapalić. Kryją się za nimi nasze wspomnienia.",
            starsDone: "H ♥ K. Zapisane na naszym niebie.", starsReset: "Zgaś gwiazdy",
            tabNewYear: "Nowy Rok", newYearIntro: "Listy i niespodzianki na święta i Nowy Rok. Otworzą się w swoim czasie.",
            tabPlans: "Plany", plansIntro: "Zdrap każdą kartę i zobacz, co zrobimy, gdy się spotkamy.",
            scratch: "Zdrap mnie", newCards: "Trzy nowe karty"
        }
    };
    const tx = () => TEXT[lang] || TEXT.en;
    // CONFIG metinlerinde henüz Lehçe yoksa İngilizcesi gösterilir.
    const pick = (texts) => texts[lang] || texts.en;

    function make(tag, className, parent, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        if (parent) parent.appendChild(node);
        return node;
    }
    function load(key) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return Array.isArray(value) ? value : [];
        } catch {
            return [];
        }
    }
    const save = (key, set) => localStorage.setItem(key, JSON.stringify([...set]));

    const overview = document.getElementById("tab-overview");
    const distanceCard = overview.querySelector(".distance-card");

    // ---------------------------------------------------------------------
    // 1) İKİ KEZ YENİ YIL
    // ---------------------------------------------------------------------
    const nyCard = make("div", "x-card x-newyear");
    const nyHeading = make("strong", "x-heading", nyCard);
    const nyRow = make("div", "x-ny-row", nyCard);
    const nyButtons = EXTRAS.newYear.map((letter) => {
        const button = make("button", "x-ny-letter", nyRow);
        button.type = "button";
        make("span", "x-ny-icon", button);
        make("span", "x-ny-title", button);
        make("span", "x-ny-sub", button);
        button.addEventListener("click", () => {
            if (Date.now() >= letter.unlockAt) openLetterModal(letter);
        });
        return button;
    });

    function countdown(ms) {
        const sec = Math.ceil(ms / 1000);
        const d = Math.floor(sec / 86400);
        const rest = [Math.floor(sec / 3600) % 24, Math.floor(sec / 60) % 60, sec % 60].map(pad).join(":");
        const dayWord = { en: d === 1 ? "day" : "days", tr: "gün", pl: d === 1 ? "dzień" : "dni" }[lang];
        return d > 0 ? `${d} ${dayWord} ${rest}` : rest;
    }

    function updateNewYear() {
        nyHeading.textContent = tx().nyTitle;
        EXTRAS.newYear.forEach((letter, i) => {
            const button = nyButtons[i];
            const left = letter.unlockAt - Date.now();
            button.disabled = left > 0;
            const iconName = left > 0 ? "lock" : letter.icon;
            if (button.dataset.state !== iconName) {
                button.dataset.state = iconName;
                button.children[0].innerHTML = icon(iconName);
            }
            button.children[1].textContent = letter.title[lang];
            button.children[2].textContent = left > 0 ? `${tx().nyLocked} ${countdown(left)}` : tx().nyOpen;
        });
    }

    // ---------------------------------------------------------------------
    // 2) ŞU AN SENDE, ŞU AN BENDE
    // ---------------------------------------------------------------------
    const PLACES = [
        { who: "me", city: CONFIG.cityA, zone: "Europe/Istanbul", lat: 36.89, lon: 30.71 },
        { who: "you", city: CONFIG.cityB, zone: "Europe/London", lat: 55.86, lon: -4.25 }
    ];
    const clockRow = make("div", "x-clocks");
    overview.insertBefore(clockRow, distanceCard);
    const clocks = PLACES.map((place) => {
        const box = make("div", "x-clock", clockRow);
        return { place, box, label: make("small", "", box), time: make("strong", "", box), sky: make("span", "x-clock-sky", box) };
    });

    // Güneşin ufka göre yaklaşık yüksekliği (derece)
    function sunElevation(date, lat, lon) {
        const rad = Math.PI / 180;
        const n = date.getTime() / 86400000 - 10957.5; // J2000'den beri gün
        const g = (357.529 + 0.98560028 * n) * rad;
        const L = (280.459 + 0.98564736 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
        const e = 23.439 * rad;
        const dec = Math.asin(Math.sin(e) * Math.sin(L));
        const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
        const hourAngle = (280.46061837 + 360.98564736629 * n + lon) * rad - ra;
        return Math.asin(Math.sin(lat * rad) * Math.sin(dec) +
            Math.cos(lat * rad) * Math.cos(dec) * Math.cos(hourAngle)) / rad;
    }

    function updateClocks() {
        const now = new Date();
        clocks.forEach(({ place, box, label, time, sky }) => {
            const height = sunElevation(now, place.lat, place.lon);
            const phase = height > -0.83 ? "day" : height > -6 ? "dusk" : "night";
            if (box.dataset.phase !== phase) box.dataset.phase = phase;
            label.textContent = `${tx()[place.who]} · ${pick(place.city)}`;
            time.textContent = new Intl.DateTimeFormat("en-GB", {
                timeZone: place.zone, hour: "2-digit", minute: "2-digit", second: "2-digit"
            }).format(now);
            const skyText = tx()[phase];
            if (sky.textContent !== skyText) {
                sky.innerHTML = icon({ day: "sun", dusk: "sunset", night: "moon" }[phase]);
                sky.append(skyText);
            }
        });
    }

    // ---------------------------------------------------------------------
    // Yeni sekmeler
    // ---------------------------------------------------------------------
    const footer = document.querySelector(".final-footer");

    function addTab(name, iconName) {
        const button = make("button", "tab-btn", tabBar);
        button.type = "button";
        button.dataset.tab = name;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-selected", "false");
        make("span", "", button).innerHTML = icon(iconName);
        const label = make("span", "", button);
        const panel = make("div", "tab-panel");
        panel.id = `tab-${name}`;
        panel.setAttribute("role", "tabpanel");
        footer.before(panel);
        return { label, panel };
    }

    // ---------------------------------------------------------------------
    // 3) BİZİM TAKIMYILDIZIMIZ
    // ---------------------------------------------------------------------
    // Koordinatlar 360x200'lük bir gökyüzünde: H (0-5), kalp (6-11), K (12-16)
    const STARS = [
        [30, 50], [30, 100], [30, 150], [88, 50], [88, 100], [88, 150],
        [180, 82], [210, 60], [240, 92], [180, 148], [120, 92], [150, 60],
        [272, 50], [272, 100], [272, 150], [330, 50], [330, 150]
    ];
    const LINES = [[0, 1, 2], [3, 4, 5], [1, 4], [6, 7, 8, 9, 10, 11, 6], [12, 13, 14], [15, 13, 16]];
    // Hangi yıldızda hangi anı/sebep var (fotoğraflar üç şekle de dağılsın diye karışık)
    const ORDER = [0, 10, 1, 11, 2, 3, 4, 12, 5, 13, 6, 7, 14, 8, 15, 9, 16];

    const stars = addTab("stars", "star");
    const starsIntro = make("p", "panel-intro", stars.panel);
    const sky = make("div", "x-sky", stars.panel);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 360 200");
    svg.setAttribute("aria-hidden", "true");
    LINES.forEach((line) => {
        const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        poly.setAttribute("points", line.map((i) => STARS[i].join(",")).join(" "));
        poly.setAttribute("pathLength", "1");
        svg.appendChild(poly);
    });
    sky.appendChild(svg);

    const lit = new Set(load("hanna_stars"));
    let openStar = null;
    const starButtons = STARS.map(([x, y], i) => {
        const button = make("button", "x-star", sky, "✦");
        button.type = "button";
        button.style.left = `${(x / 360) * 100}%`;
        button.style.top = `${(y / 200) * 100}%`;
        button.setAttribute("aria-label", `⭐ ${i + 1}`);
        button.addEventListener("click", () => {
            const wasComplete = lit.size === STARS.length;
            lit.add(i);
            openStar = i;
            save("hanna_stars", lit);
            renderStars();
            if (!wasComplete && lit.size === STARS.length) {
                toast(tx().starsDone, 4000);
                spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.4, 1.4);
            }
        });
        return button;
    });
    const starStatus = make("strong", "x-heading", stars.panel);
    const starMemory = make("div", "x-card x-memory", stars.panel);
    starMemory.setAttribute("aria-live", "polite");
    const starPhoto = make("img", "", starMemory);
    starPhoto.decoding = "async";
    const starCaption = make("strong", "x-heading", starMemory);
    const starNote = make("p", "", starMemory);
    const starReset = make("button", "btn-ghost", stars.panel);
    starReset.type = "button";
    starReset.addEventListener("click", () => {
        lit.clear();
        openStar = null;
        save("hanna_stars", lit);
        renderStars();
    });

    function renderStars() {
        const done = lit.size === STARS.length;
        stars.label.textContent = tx().tabStars;
        starsIntro.textContent = tx().starsIntro;
        starButtons.forEach((button, i) => button.classList.toggle("lit", lit.has(i)));
        sky.classList.toggle("done", done);
        starStatus.textContent = done ? tx().starsDone : `${lit.size} / ${STARS.length}`;
        starReset.textContent = tx().starsReset;
        starReset.hidden = lit.size === 0;
        starMemory.hidden = openStar === null;
        if (openStar === null) return;
        const n = ORDER[openStar];
        const memory = CONFIG.memories[n];
        starPhoto.hidden = !memory;
        starCaption.hidden = !memory;
        if (memory) {
            starPhoto.src = memory.photo;
            starPhoto.alt = pick(memory.caption);
            starCaption.textContent = pick(memory.caption);
            starNote.textContent = pick(memory.note);
        } else {
            starNote.textContent = t().reasons[(n - CONFIG.memories.length) % t().reasons.length];
        }
    }

    // ---------------------------------------------------------------------
    // 4) KAVUŞUNCA YAPACAKLARIMIZ (kazı kazan)
    // ---------------------------------------------------------------------
    const plans = addTab("plans", "ticket");
    const plansIntro = make("p", "panel-intro", plans.panel);
    const grid = make("div", "x-scratch-grid", plans.panel);
    const newCards = make("button", "btn-soft", plans.panel);
    newCards.type = "button";
    make("span", "", newCards).innerHTML = icon("refresh-cw");
    const newCardsLabel = make("span", "", newCards);

    // Karışık deste: sıradaki planlar tarayıcıda saklanır, böylece sayfa yeniden
    // açılınca da yeni planlar gelir. Deste bitince yeniden karılır.
    function drawPlans(count) {
        const valid = (i) => Number.isInteger(i) && i >= 0 && i < EXTRAS.plans.length;
        let deck = load("hanna_plan_deck").filter(valid);
        if (deck.length < count) {
            const fresh = EXTRAS.plans.map((_, i) => i).filter((i) => !deck.includes(i) && !lastPlans.includes(i));
            for (let i = fresh.length - 1; i > 0; i--) {
                const k = Math.floor(Math.random() * (i + 1));
                [fresh[i], fresh[k]] = [fresh[k], fresh[i]];
            }
            deck = deck.concat(fresh);
        }
        lastPlans = deck.splice(0, count);
        save("hanna_plan_deck", deck);
        return lastPlans.map((i) => EXTRAS.plans[i]);
    }

    let lastPlans = [];
    let touched = false; // bu üç karttan biri kazındı mı
    let cards = [];

    function dealCards() {
        touched = false;
        grid.textContent = "";
        cards = drawPlans(3).map((plan) => {
            const card = make("div", "x-scratch", grid);
            const content = make("div", "x-scratch-content", card);
            make("span", "x-scratch-icon", content).innerHTML = icon(plan.icon);
            const label = make("p", "", content);
            const item = { plan, card, content, label, canvas: null };
            addCover(item);
            return item;
        });
        renderPlans();
    }
    newCards.addEventListener("click", dealCards);
    // Kazınmış kartlar kalmaz: bölüme her dönüşte üç yeni kart gelir.
    document.addEventListener("tabchange", (e) => {
        if (e.detail === "plans" && touched) dealCards();
    });

    function reveal(item) {
        if (!item.canvas) return;
        touched = true;
        item.canvas.remove();
        item.canvas = null;
        item.content.removeAttribute("aria-hidden");
        spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.5, 0.6);
    }

    function paintCover(item) {
        const canvas = item.canvas;
        const w = item.card.clientWidth;
        const h = item.card.clientHeight;
        const scale = Math.min(2, window.devicePixelRatio || 1);
        const width = Math.round(w * scale);
        const height = Math.round(h * scale);
        if (!canvas || !w || (canvas.width === width && canvas.height === height)) return;
        canvas.width = width;
        canvas.height = height;
        const g = canvas.getContext("2d", { willReadFrequently: true });
        g.scale(scale, scale);
        // Fırçalanmış altın folyo
        const foil = g.createLinearGradient(0, 0, w, h);
        [[0, "#8f6529"], [0.28, "#e6cb91"], [0.45, "#c0934a"], [0.62, "#f3e0b3"], [1, "#9c7031"]]
            .forEach(([stop, color]) => foil.addColorStop(stop, color));
        g.fillStyle = foil;
        g.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 1) {
            g.fillStyle = `rgba(${Math.random() < 0.5 ? "255,246,220" : "74,44,10"},${Math.random() * 0.07})`;
            g.fillRect(0, y, w, 1);
        }
        g.strokeStyle = "rgba(66, 10, 27, 0.45)";
        g.lineWidth = 1;
        g.strokeRect(8.5, 8.5, w - 17, h - 17);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = "#420a1b";
        g.font = "italic 600 22px 'Cormorant Garamond', Georgia, serif";
        g.fillText(tx().scratch, w / 2, h / 2);
    }

    function addCover(item) {
        const canvas = make("canvas", "x-cover", item.card);
        canvas.setAttribute("role", "button");
        canvas.setAttribute("tabindex", "0");
        item.canvas = canvas;
        item.content.setAttribute("aria-hidden", "true");
        let last = null;

        function scratch(e) {
            const box = canvas.getBoundingClientRect();
            const point = [
                (e.clientX - box.left) * (canvas.width / box.width),
                (e.clientY - box.top) * (canvas.height / box.height)
            ];
            const g = canvas.getContext("2d");
            g.globalCompositeOperation = "destination-out";
            g.strokeStyle = "#000"; // tam opak olmalı, yoksa folyo yarım silinir
            g.lineWidth = 40 * (canvas.width / box.width);
            g.setTransform(1, 0, 0, 1, 0, 0);
            g.lineCap = "round";
            g.beginPath();
            g.moveTo(...(last || point));
            g.lineTo(point[0] + 0.1, point[1]);
            g.stroke();
            last = point;
            touched = true;
        }
        function finish() {
            if (last === null || item.canvas !== canvas) return;
            last = null;
            const data = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
            let clear = 0;
            let total = 0;
            for (let i = 3; i < data.length; i += 4 * 16) {
                total++;
                if (data[i] === 0) clear++;
            }
            if (clear / total > 0.45) reveal(item);
        }
        canvas.addEventListener("pointerdown", (e) => {
            canvas.setPointerCapture(e.pointerId);
            last = null;
            scratch(e);
        });
        canvas.addEventListener("pointermove", (e) => {
            if (last) scratch(e);
        });
        canvas.addEventListener("pointerup", finish);
        canvas.addEventListener("pointercancel", finish);
        canvas.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                reveal(item);
            }
        });
        // Sekme gizliyken boyut 0 olur; görünür olunca boyanır.
        new ResizeObserver(() => paintCover(item)).observe(item.card);
    }

    function renderPlans() {
        plans.label.textContent = tx().tabPlans;
        plansIntro.textContent = tx().plansIntro;
        newCardsLabel.textContent = tx().newCards;
        cards.forEach((item) => {
            item.label.textContent = item.plan[lang];
            if (item.canvas && item.canvas.getAttribute("aria-label") !== tx().scratch) {
                item.canvas.setAttribute("aria-label", tx().scratch);
                // Yazı dili değişti: folyoyu yeniden boya
                item.canvas.width = 0;
                paintCover(item);
            }
        });
    }

    // ---------------------------------------------------------------------
    // 5) YILBAŞI SEKMESİ (Noel sürprizi varsa christmas.js buraya ekler)
    // ---------------------------------------------------------------------
    const newYear = addTab("newyear", "tree-pine");
    const newYearIntro = make("p", "panel-intro", newYear.panel);
    newYear.panel.appendChild(nyCard);

    // ---------------------------------------------------------------------
    function renderAll() {
        newYear.label.textContent = tx().tabNewYear;
        newYearIntro.textContent = tx().newYearIntro;
        updateNewYear();
        updateClocks();
        renderStars();
        renderPlans();
        updatePager();
    }
    dealCards();
    renderAll();
    // Eski sürümün kaydı artık kullanılmıyor
    localStorage.removeItem("hanna_scratched");
    // Folyodaki yazı için yazı tipi önceden yüklenir
    if (document.fonts) document.fonts.load("italic 600 22px 'Cormorant Garamond'").catch(() => {});
    // script.js'teki dil değiştirme dinleyicisi önce çalışır, sonra bu.
    document.getElementById("langBtn").addEventListener("click", renderAll);
    setInterval(() => {
        updateNewYear();
        updateClocks();
    }, 1000);
})();
