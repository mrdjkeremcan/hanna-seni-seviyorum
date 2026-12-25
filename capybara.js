// A capybara in a red scarf that wanders along the bottom of the page.
// It walks behind everything and takes no taps; tapping near it only makes it hop.
(() => {
    const capy = document.createElement("div");
    capy.className = "capy low";
    capy.setAttribute("aria-hidden", "true");
    capy.innerHTML = `
<svg viewBox="0 0 160 104">
  <defs>
    <linearGradient id="capyFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a55"/><stop offset="0.55" stop-color="#9c6839"/><stop offset="1" stop-color="#6d4422"/></linearGradient>
    <linearGradient id="capyFace" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#c9945f"/><stop offset="0.6" stop-color="#a87242"/><stop offset="1" stop-color="#7b4e29"/></linearGradient>
    <linearGradient id="capyScarf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c2314f"/><stop offset="1" stop-color="#7d1a34"/></linearGradient>
    <radialGradient id="capyOrange" cx="0.35" cy="0.3"><stop offset="0" stop-color="#ffd08a"/><stop offset="0.5" stop-color="#f0913a"/><stop offset="1" stop-color="#b8560f"/></radialGradient>
  </defs>
  <g class="turn">
    <ellipse cx="76" cy="100" rx="58" ry="3.500" fill="#000" opacity="0.35"/>
    <path class="leg" d="M44 70 q-3 14 -1 23 q-3 5 2 6 h9 q3 -1 2 -5 q-1 -12 2 -22z" fill="#5a3719"/>
    <path class="leg b" d="M94 70 q0 14 1 23 q-2 5 2 6 h9 q3 -1 2 -5 q-1 -12 0 -22z" fill="#5a3719"/>
    <g class="bob">
      <path class="body" d="M17 58 C15 33 36 21 64 21 C86 20 104 24 113 36 C121 48 119 68 108 77 C96 86 40 87 27 79 C19 74 17 67 17 58Z" fill="url(#capyFur)"/>
      <path d="M34 37 q6 -5 13 -7 M53 28 q8 -2 15 -2 M29 52 q3 -5 8 -8 M45 45 q7 -4 14 -5 M64 38 q8 -2 15 -1 M35 66 q5 -5 11 -7 M55 58 q8 -3 16 -3 M78 52 q7 -1 13 1 M62 72 q8 -3 16 -2" fill="none" stroke="#6d4422" stroke-width="1.300" stroke-linecap="round" opacity="0.5"/>
      <g class="head">
        <path class="ear" d="M101 19 q-3 -10 4 -11 q7 0 7 10z" fill="#7b4e29"/>
        <path d="M92 31 C95 18 106 14 119 15 C133 16 146 21 150 29 C154 38 152 49 144 53 C134 57 124 56 116 60 C107 65 95 62 91 52 C89 45 90 37 92 31Z" fill="url(#capyFace)"/>
        <path class="jaw" d="M150 43 C147 53 137 56 127 55 C133 52 142 50 150 43Z" fill="#6d4422"/>
        <path d="M139 24 C147 23 153 29 152 36 C151 41 145 41 142 36 C140 32 137 28 139 24Z" fill="#5a3719" opacity="0.75"/>
        <ellipse cx="147.500" cy="30" rx="1.700" ry="2.300" fill="#24120a"/>
        <path d="M150 43 q-9 5 -17 4" fill="none" stroke="#3b210f" stroke-width="1.400" stroke-linecap="round"/>
        <g class="eye"><ellipse cx="121" cy="27" rx="3.400" ry="3.500" fill="#1d0e07"/><circle cx="122.200" cy="25.800" r="1.100" fill="#fff"/></g>
        <path d="M117.200 24.800 q4 -2.600 7.600 0" fill="none" stroke="#5a3719" stroke-width="1.800" stroke-linecap="round"/>
        <ellipse cx="124" cy="39" rx="5" ry="3" fill="#d8697a" opacity="0.32"/>
        <g><circle cx="116" cy="8" r="7.500" fill="url(#capyOrange)"/><path d="M116 1.500 q5 -5 9 -2 q-4 4 -9 2z" fill="#3f7a55"/></g>
      </g>
    </g>
    <path class="leg b" d="M32 68 q-4 15 -2 25 q-3 5 2 6 h10 q3 -1 2 -5 q0 -13 5 -24z" fill="#7b4e29"/>
    <path class="leg" d="M80 70 q-1 14 1 23 q-3 5 2 6 h10 q3 -1 2 -5 q-1 -13 2 -23z" fill="#7b4e29"/>
    <g class="bob">
      <path d="M90 32 C86 45 90 60 101 68 L110 62 C100 55 98 44 101 33Z" fill="url(#capyScarf)"/>
      <path d="M93 60 q-7 11 -4 23 l9 -1 q-1 -10 5 -17z" fill="url(#capyScarf)"/>
      <path d="M89 79 l9 -1 M90.500 73 l8 -1" stroke="#f0dcae" stroke-width="1.600"/>
    </g>
  </g>
</svg>`;
    document.body.appendChild(capy);

    const main = document.getElementById("s4");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const SPEED = 26; // pixels a second
    let x = 0;
    let timer = null;

    const width = () => capy.offsetWidth;
    const place = (seconds) => {
        capy.style.transitionDuration = `${seconds}s, 0.8s`;
        capy.style.transform = `translateX(${x}px)`;
    };
    const pose = (name) => ["walking", "eating"].forEach((c) => capy.classList.toggle(c, c === name));

    function walk() {
        const space = Math.max(0, window.innerWidth - width());
        // Prefer the far side, so it crosses the page instead of pacing in place
        const target = x > space / 2 ? Math.random() * space * 0.45 : space * (0.55 + Math.random() * 0.45);
        const seconds = Math.abs(target - x) / SPEED;
        capy.classList.toggle("left", target < x);
        x = target;
        pose("walking");
        place(seconds);
        timer = setTimeout(rest, seconds * 1000);
    }

    function rest() {
        pose(Math.random() < 0.5 ? "eating" : "");
        timer = setTimeout(walk, 2500 + Math.random() * 4500);
    }

    function start() {
        clearTimeout(timer);
        const space = Math.max(0, window.innerWidth - width());
        if (calm.matches) {
            x = space * 0.78;
            pose("");
            place(0);
            return;
        }
        x = -width() - 10;
        place(0);
        timer = setTimeout(walk, 600);
    }

    // It stands on the back/forward buttons when they are on the screen
    new MutationObserver(() => capy.classList.toggle("low", !main.classList.contains("active")))
        .observe(main, { attributes: true, attributeFilter: ["class"] });

    let lastWidth = window.innerWidth;
    window.addEventListener("resize", () => {
        if (window.innerWidth === lastWidth) return; // the phone's address bar only changes the height
        lastWidth = window.innerWidth;
        start();
    });

    window.addEventListener("pointerdown", (e) => {
        const box = capy.getBoundingClientRect();
        const near = e.clientX > box.left && e.clientX < box.right && e.clientY > box.top && e.clientY < box.bottom;
        if (!near || e.target.closest("button, .tree, .wait, .modal-backdrop, .noel")) return;
        capy.classList.remove("happy");
        void capy.offsetWidth;
        capy.classList.add("happy");
        for (let i = 0; i < 4; i++) {
            setTimeout(() => spawnTouchHeart(box.left + box.width * Math.random(), box.top), i * 110);
        }
    });

    start();
})();
