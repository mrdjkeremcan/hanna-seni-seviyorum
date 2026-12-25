// Hanna için Noel sürprizi (Wigilia). 24-26 Aralık 2026 arasında Yılbaşı sekmesinde
// bir zarf olarak durur (sekmeyi extras.js kurar). Önizleme için adresin sonuna ?noel ekle.
(() => {
    const FROM = Date.parse("2026-12-24T00:00:00Z");
    const UNTIL = Date.parse("2026-12-27T00:00:00Z"); // Glasgow'da 26 Aralık bitene kadar
    const preview = new URLSearchParams(location.search).has("noel");
    if (!preview && (Date.now() < FROM || Date.now() >= UNTIL)) return;

    // Metinleri buradan düzenle.
    const TEXT = {
        en: {
            hello: "Merry Christmas, my love. I hid a little Wigilia for you here.",
            starHint: "In Poland, Christmas starts with the first star. Find it and tap it. ⭐",
            waferHint: "Now the opłatek. I'm holding the other side. Tap to break it with me.",
            wishesTitle: "My wishes for you",
            wishes: "I wish you a warm home, a full table and a heart with no worries in it.\n\nI wish you health, laughter and every dream you haven't even told me yet.\n\nAnd my own wish: that one Christmas soon, we break a real one together, with no screen between us.",
            chairHint: "Polish tables keep one empty place for an unexpected guest.",
            chairButton: "Save it for me 🪑",
            end: "Then it's mine. I'm not there yet, but I'm on my way.\n\nKocham Cię, Hanna.",
            close: "Back to your page 💌",
            cardTitle: "Your Wigilia surprise", cardSub: "Tap to open",
            sign: "Your Kerem ❤️"
        },
        tr: {
            hello: "Mutlu Noeller sevgilim. Buraya senin için küçük bir Wigilia sakladım.",
            starHint: "Polonya'da Noel ilk yıldızla başlar. Onu bul ve dokun. ⭐",
            waferHint: "Şimdi sıra opłatek'te. Öbür ucunu ben tutuyorum. Benimle bölmek için dokun.",
            wishesTitle: "Senin için dileklerim",
            wishes: "Sana sıcacık bir ev, dolu bir sofra ve içinde hiç dert olmayan bir kalp diliyorum.\n\nSana sağlık ve kahkaha diliyorum; bana henüz söylemediklerin dahil her hayalin gerçek olsun.\n\nKendi dileğim de şu: yakında bir Noel'de gerçek bir opłatek'i birlikte bölelim, aramızda ekran olmadan.",
            chairHint: "Polonya sofralarında beklenmedik bir misafir için bir yer boş bırakılır.",
            chairButton: "O yeri bana ayır 🪑",
            end: "O zaman orası benim. Henüz orada değilim ama yoldayım.\n\nKocham Cię, Hanna.",
            close: "Sayfana dön 💌",
            cardTitle: "Wigilia sürprizin", cardSub: "Açmak için dokun",
            sign: "Kerem'in ❤️"
        },
        pl: {
            hello: "Wesołych Świąt, kochanie. Mam tu dla Ciebie małą, ukrytą Wigilię.",
            starHint: "Święta zaczynają się od pierwszej gwiazdki. Znajdź ją i dotknij. ⭐",
            waferHint: "Teraz opłatek. Z drugiej strony trzymam go ja. Dotknij, aby się nim ze mną przełamać.",
            wishesTitle: "Moje życzenia dla Ciebie",
            wishes: "Życzę Ci ciepłego domu, pełnego stołu i serca bez żadnych trosk.\n\nŻyczę Ci zdrowia, śmiechu i spełnienia wszystkich marzeń, nawet tych, o których jeszcze mi nie mówisz.\n\nMam też własne życzenie: żebyśmy już niedługo, w któreś święta, przełamali się prawdziwym opłatkiem, bez ekranu między nami.",
            chairHint: "Na polskim stole zawsze czeka jedno puste miejsce dla niespodziewanego gościa.",
            chairButton: "Zachowaj je dla mnie 🪑",
            end: "W takim razie jest moje. Jeszcze mnie tam nie ma, ale jestem już w drodze.\n\nKocham Cię, Haniu.",
            close: "Wróć do swojej strony 💌",
            cardTitle: "Twoja wigilijna niespodzianka", cardSub: "Dotknij, aby otworzyć",
            sign: "Twój Kerem ❤️"
        }
    };

    function make(tag, className, parent, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        if (parent) parent.appendChild(node);
        return node;
    }

    const overlay = make("div", "noel gone", document.body);
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Wesołych Świąt");

    const snow = make("div", "noel-snow", overlay);
    snow.setAttribute("aria-hidden", "true");
    makeSnow(snow, 45);

    const card = make("div", "noel-card", overlay);

    // Yılbaşı sekmesindeki zarf
    const tab = document.querySelector('[data-tab="newyear"]');
    const envelope = make("button", "mini-env noel-open");
    envelope.type = "button";
    make("span", "mini-env-icon", envelope).innerHTML = icon("tree-pine");
    const envelopeTitle = make("span", "mini-env-title", envelope);
    const envelopeSub = make("span", "mini-env-sub", envelope);
    document.querySelector("#tab-newyear .panel-intro").after(envelope);
    tab.classList.toggle("has-new", !localStorage.getItem("hanna_noel_opened"));

    const close = () => {
        if (overlay.classList.contains("gone")) return;
        overlay.classList.add("gone");
        envelope.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
    });

    let step = 0;
    const lang = () => (TEXT[document.documentElement.lang] ? document.documentElement.lang : "en");

    function button(className, text, onClick) {
        const node = make("button", className, card, text);
        node.type = "button";
        node.addEventListener("click", onClick);
        return node;
    }
    const go = (next) => () => {
        step = next;
        render();
    };

    function render() {
        const tx = TEXT[lang()];
        card.textContent = "";
        const switcher = make("div", "lang-switch noel-lang", card);
        switcher.setAttribute("role", "group");
        document.querySelectorAll("#langBtn [data-lang]").forEach((original) => {
            const copy = original.cloneNode(true);
            copy.addEventListener("click", () => {
                original.click();
                render();
            });
            switcher.appendChild(copy);
        });
        const exit = button("modal-close", "", close);
        exit.innerHTML = icon("x");
        exit.setAttribute("aria-label", t().labelClose);
        make("h2", "", card, "Wesołych Świąt, Haniu");

        if (step === 0) {
            make("p", "", card, tx.hello);
            make("p", "noel-hint", card, tx.starHint);
            const sky = make("div", "noel-sky", card);
            const star = make("button", "noel-star", sky, "★");
            star.type = "button";
            star.setAttribute("aria-label", "Pierwsza gwiazdka");
            star.addEventListener("click", go(1));
        } else if (step === 1) {
            make("p", "noel-hint", card, tx.waferHint);
            const wafer = button("noel-wafer", "", () => {
                if (wafer.classList.contains("broken")) return;
                wafer.classList.add("broken");
                setTimeout(go(2), 1300);
            });
            wafer.setAttribute("aria-label", "Opłatek");
            make("span", "noel-half left", wafer, "★");
            make("span", "noel-half right", wafer, "★");
        } else if (step === 2) {
            make("h3", "", card, tx.wishesTitle);
            make("p", "", card, tx.wishes);
            make("p", "noel-hint", card, tx.chairHint);
            button("noel-main", tx.chairButton, go(3));
        } else {
            make("div", "noel-table", card, "🕯️ 🍽️ 🪑❤️");
            make("p", "", card, tx.end);
            make("p", "noel-sign", card, tx.sign);
            button("noel-main", tx.close, close);
        }
    }

    function renderEnvelope() {
        envelopeTitle.textContent = TEXT[lang()].cardTitle;
        envelopeSub.textContent = TEXT[lang()].cardSub;
    }
    envelope.addEventListener("click", () => {
        localStorage.setItem("hanna_noel_opened", "1");
        tab.classList.remove("has-new");
        step = 0;
        render();
        overlay.classList.remove("gone");
    });
    document.getElementById("langBtn").addEventListener("click", renderEnvelope);
    renderEnvelope();
})();
