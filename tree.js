// The New Year tree on the opening, with the gifts under it. The fir, the ornaments and the
// gifts are painted once; only the lights and the star move after that.
// script.js adds "lit" to #tree when it is tapped.
(() => {
    const tree = document.getElementById("tree");
    const stage = document.getElementById("s1");
    const canvas = document.getElementById("treeCanvas");
    const g = canvas.getContext("2d");
    const painted = document.createElement("canvas");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Drawing space is 300x384 with a margin around it, so the glow is never cut off.
    const MARGIN = 60;
    const WIDTH = 300 + MARGIN * 2;
    const HEIGHT = 384 + MARGIN * 2;
    const CENTER = 150;
    const GROUND = 366;
    const TURN = Math.PI * 2;

    // The same tree on every visit
    let seed = 11;
    const random = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
    };
    const between = (a, b) => a + random() * (b - a);

    // Eight skirts of branches, from the ground up
    const TIERS = 8;
    const tiers = Array.from({ length: TIERS }, (_, i) => {
        const t = i / (TIERS - 1);
        return { t, edge: 86 + t * 224, radius: 27 + t * 101, height: 42 + t * 42 };
    });
    // Lower edge of a skirt: u goes from -1 (left) to 1 (right), the middle comes forward
    const edgeAt = (tier, u) => tier.edge + tier.radius * 0.17 * Math.sqrt(Math.max(0, 1 - u * u));

    const GREENS = ["#071912", "#0b241a", "#113023", "#183e2d", "#21503a", "#2e654b", "#437f62", "#6fa487"];

    function paintTier(c, tier) {
        // Solid base under the needles, so nothing shows through
        c.fillStyle = "#0b2219";
        c.beginPath();
        c.moveTo(CENTER, tier.edge - tier.height - 8);
        for (let u = -0.9; u <= 0.91; u += 0.1) c.lineTo(CENTER + u * tier.radius, edgeAt(tier, u) - 7);
        c.closePath();
        c.fill();

        // Branches: the sides first, the middle last because it is closest
        const count = 15 + Math.round(tier.t * 16);
        const branches = Array.from({ length: count }, (_, i) => (i / (count - 1)) * 2 - 1)
            .sort((a, b) => Math.abs(b) - Math.abs(a));
        for (const u of branches) {
            const tipX = CENTER + u * tier.radius * between(0.95, 1.05);
            const tipY = edgeAt(tier, u) + between(-3.5, 3.5);
            const fromX = CENTER + u * tier.radius * 0.1;
            const fromY = tier.edge - tier.height;
            // Branches leave the trunk sideways, then bend down
            const bendX = fromX + (tipX - fromX) * 0.62;
            const bendY = fromY + (tipY - fromY) * 0.42;
            const needles = GREENS.map(() => []);
            const steps = Math.round(9 + tier.t * 8);
            for (let i = 1; i <= steps; i++) {
                const s = i / steps;
                const x = (1 - s) ** 2 * fromX + 2 * s * (1 - s) * bendX + s * s * tipX;
                const y = (1 - s) ** 2 * fromY + 2 * s * (1 - s) * bendY + s * s * tipY;
                const angle = Math.atan2(2 * (1 - s) * (bendY - fromY) + 2 * s * (tipY - bendY),
                    2 * (1 - s) * (bendX - fromX) + 2 * s * (tipX - bendX));
                const twig = (6 + tier.t * 6) * (1.15 - s * 0.55);
                for (const side of i === steps ? [0, -0.6, 0.6] : [-1, 1]) {
                    const lean = angle + side * between(0.45, 0.8);
                    for (let n = 0; n < 9; n++) {
                        const along = (n / 9) * twig;
                        const nx = x + Math.cos(lean) * along;
                        const ny = y + Math.sin(lean) * along;
                        const na = lean + (n % 2 ? 1 : -1) * between(0.35, 0.85);
                        const length = between(2.6, 4.6);
                        // Light falls from the upper left; tips are brighter than the inside
                        const light = 0.1 + s * 0.5 + (n / 9) * 0.16 - u * 0.1 - Math.sin(na) * 0.08 + between(-0.12, 0.12);
                        needles[Math.max(0, Math.min(7, Math.floor(light * 8.6)))]
                            .push(nx, ny, nx + Math.cos(na) * length, ny + Math.sin(na) * length);
                    }
                }
            }
            c.lineWidth = 0.85;
            c.lineCap = "round";
            needles.forEach((lines, shade) => {
                c.strokeStyle = GREENS[shade];
                c.beginPath();
                for (let i = 0; i < lines.length; i += 4) {
                    c.moveTo(lines[i], lines[i + 1]);
                    c.lineTo(lines[i + 2], lines[i + 3]);
                }
                c.stroke();
            });
        }
    }

    // Shadow that a skirt throws on the one below it
    function shadeBelow(c, tier) {
        c.save();
        c.globalCompositeOperation = "source-atop";
        for (let i = 5; i > 0; i--) {
            c.fillStyle = "rgba(2, 10, 8, 0.17)";
            c.beginPath();
            c.moveTo(CENTER, tier.edge - tier.height);
            for (let u = -1; u <= 1.01; u += 0.1) c.lineTo(CENTER + u * (tier.radius + i), edgeAt(tier, u) + i * 3);
            c.closePath();
            c.fill();
        }
        c.restore();
    }

    function ball(c, x, y, r, [shine, body, edge]) {
        const shadow = c.createRadialGradient(x + 1, y + 2, r * 0.6, x + 1, y + 2, r * 1.7);
        shadow.addColorStop(0, "rgba(2, 8, 6, 0.6)");
        shadow.addColorStop(1, "rgba(2, 8, 6, 0)");
        c.fillStyle = shadow;
        c.fillRect(x - r * 2, y - r * 2, r * 4, r * 4);
        c.fillStyle = "#b98a3e";
        c.fillRect(x - r * 0.24, y - r * 1.24, r * 0.48, r * 0.4);
        const fill = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
        fill.addColorStop(0, shine);
        fill.addColorStop(0.42, body);
        fill.addColorStop(1, edge);
        c.fillStyle = fill;
        c.beginPath();
        c.arc(x, y, r, 0, TURN);
        c.fill();
        // Light coming back from the other side
        c.strokeStyle = "rgba(255, 236, 200, 0.28)";
        c.lineWidth = r * 0.1;
        c.beginPath();
        c.arc(x, y, r * 0.84, 0.35, 1.5);
        c.stroke();
        c.fillStyle = "rgba(255, 255, 255, 0.8)";
        c.beginPath();
        c.ellipse(x - r * 0.36, y - r * 0.44, r * 0.2, r * 0.12, -0.7, 0, TURN);
        c.fill();
    }

    const LOOKS = [
        ["#fff3cf", "#cf9f4c", "#5f3a0e"],
        ["#e98a99", "#8b1a37", "#2a0410"],
        ["#ffffff", "#e3d3b7", "#7d6644"]
    ];

    // Garlands hang across the front in slanted arcs. Bulbs are placed first; ornaments avoid them.
    const behindGifts = (x, y) => (Math.abs(x - 86) < 30 && y > 298) || (Math.abs(x - 215) < 32 && y > 294);
    const bulbs = [];
    tiers.slice(0, -1).forEach((tier, i) => {
        const y = tier.edge + 17 + tier.t * 4;
        const reach = tier.radius + 7;
        const count = Math.round(6 + tier.t * 13);
        const slope = i % 2 ? -1 : 1;
        for (let n = 0; n < count; n++) {
            const u = ((n + 0.5) / count) * 2 - 1;
            const bulbX = CENTER + u * reach * 0.93;
            const bulbY = y + Math.sqrt(1 - u * u) * tier.radius * 0.15 + slope * u * 4;
            if (bulbY > 294 && Math.abs(bulbX - CENTER) > 38) continue; // behind the gifts
            bulbs.push({
                x: bulbX,
                y: bulbY,
                order: 1 - tier.t,
                phase: random() * TURN,
                size: between(0.85, 1.15)
            });
        }
    });

    const ornaments = [];
    tiers.forEach((tier) => {
        for (let attempt = 0; attempt < 60; attempt++) {
            const u = between(-0.88, 0.88);
            const r = between(4.6, 6.4) * (0.72 + tier.t * 0.38);
            const x = CENTER + u * tier.radius;
            const y = edgeAt(tier, u) - between(1, 12);
            const free = bulbs.every((b) => Math.hypot(b.x - x, b.y - y) > r + 3.5)
                && ornaments.every((o) => Math.hypot(o.x - x, o.y - y) > (o.r + r) * 1.9 + 6);
            if (free && y < 312 && !behindGifts(x, y + r)) ornaments.push({ x, y, r, look: LOOKS[ornaments.length % 3] });
        }
    });

    function gradient(c, x0, y0, x1, y1, colors) {
        const fill = c.createLinearGradient(x0, y0, x1, y1);
        colors.forEach((color, i) => fill.addColorStop(i / (colors.length - 1), color));
        return fill;
    }

    const PAPERS = {
        wine: { front: ["#8a1d39", "#520f22"], lid: ["#a32a49", "#6c1730"], top: "#bb4763" },
        ivory: { front: ["#f4ead6", "#c9b48e"], lid: ["#fffaf0", "#dcc9a5"], top: "#fffdf6" },
        gold: { front: ["#e3c280", "#9a6f2e"], lid: ["#f3dca6", "#b98a42"], top: "#fbeccb" },
        green: { front: ["#24503c", "#0f2a1e"], lid: ["#306850", "#17392a"], top: "#4a8469" }
    };
    const RIBBONS = {
        gold: ["#a87a36", "#f6e6bd", "#b98a42"],
        wine: ["#5b1025", "#a32a49", "#5b1025"]
    };

    // A box with a lid, a ribbon and a bow; x is the middle, y the floor
    function gift(c, x, y, w, h, paperName, ribbonName, named) {
        const paper = PAPERS[paperName];
        const ribbon = RIBBONS[ribbonName];
        const left = x - w / 2;
        const lidH = Math.max(7, h * 0.2);
        const topH = 5;
        const lidY = y - h;
        const band = w * 0.14;

        const floor = c.createRadialGradient(0, 0, 0, 0, 0, w * 0.75);
        floor.addColorStop(0, "rgba(0, 0, 0, 0.65)");
        floor.addColorStop(1, "rgba(0, 0, 0, 0)");
        c.save();
        c.translate(x, y);
        c.scale(1, 0.16);
        c.fillStyle = floor;
        c.fillRect(-w, -w, w * 2, w * 2);
        c.restore();

        c.fillStyle = gradient(c, left, lidY, left + w, y, paper.front);
        c.fillRect(left, lidY, w, h);
        c.fillStyle = gradient(c, x - band / 2, 0, x + band / 2, 0, ribbon);
        if (named) initials(c, x, y - (h - lidH) / 2);
        else c.fillRect(x - band / 2, lidY, band, h);
        // Shadow under the lid
        c.fillStyle = gradient(c, 0, lidY + lidH, 0, lidY + lidH + 6, ["rgba(20, 4, 8, 0.45)", "rgba(20, 4, 8, 0)"]);
        c.fillRect(left, lidY + lidH, w, 6);

        c.fillStyle = paper.top;
        c.beginPath();
        c.moveTo(left - 2, lidY);
        c.lineTo(left + 4, lidY - topH);
        c.lineTo(left + w - 4, lidY - topH);
        c.lineTo(left + w + 2, lidY);
        c.fill();
        c.fillStyle = gradient(c, left, lidY, left + w, lidY + lidH, paper.lid);
        c.fillRect(left - 2, lidY, w + 4, lidH);
        c.fillStyle = gradient(c, x - band / 2, 0, x + band / 2, 0, ribbon);
        c.beginPath();
        c.moveTo(x - band * 0.42, lidY - topH);
        c.lineTo(x + band * 0.42, lidY - topH);
        c.lineTo(x + band / 2, lidY);
        c.lineTo(x + band / 2, lidY + lidH);
        c.lineTo(x - band / 2, lidY + lidH);
        c.lineTo(x - band / 2, lidY);
        c.fill();

        // Bow: two tails, two filled loops with a dark inside, and the knot
        const by = lidY - topH + 1;
        const size = Math.min(13, w * 0.27);
        for (const side of [-1, 1]) {
            c.save();
            c.translate(x, by);
            c.scale(side, 1);
            c.fillStyle = ribbon[0];
            c.beginPath();
            c.moveTo(0, -1);
            c.quadraticCurveTo(size * 0.6, 0, size * 0.95, size * 0.5);
            c.lineTo(size * 0.62, size * 0.52);
            c.quadraticCurveTo(size * 0.3, size * 0.25, 0, 2);
            c.fill();
            c.fillStyle = gradient(c, 0, -size, size, 0, [ribbon[1], ribbon[0]]);
            c.beginPath();
            c.moveTo(0, 0);
            c.bezierCurveTo(size * 0.25, -size * 1.05, size * 1.35, -size * 1.05, size * 1.18, -size * 0.3);
            c.bezierCurveTo(size * 1.08, size * 0.1, size * 0.4, size * 0.08, 0, 0);
            c.fill();
            c.fillStyle = "rgba(30, 6, 12, 0.5)";
            c.beginPath();
            c.moveTo(size * 0.3, -size * 0.18);
            c.bezierCurveTo(size * 0.45, -size * 0.68, size * 1.02, -size * 0.72, size * 0.95, -size * 0.3);
            c.bezierCurveTo(size * 0.88, -size * 0.08, size * 0.55, -size * 0.08, size * 0.3, -size * 0.18);
            c.fill();
            c.restore();
        }
        c.fillStyle = gradient(c, x - 3, by - 3, x + 3, by + 3, [ribbon[1], ribbon[0]]);
        c.beginPath();
        c.ellipse(x, by - size * 0.12, size * 0.26, size * 0.24, 0, 0, TURN);
        c.fill();
    }

    // "H ♥ K" on the front of the middle box
    function initials(c, x, y) {
        c.fillStyle = "#4a0d1f";
        c.font = "600 15px 'Cormorant Garamond', Georgia, serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("H", x - 14, y);
        c.fillText("K", x + 14, y);
        c.save();
        c.translate(x - 4.5, y - 5);
        c.scale(0.375, 0.375);
        c.fill(HEART);
        c.restore();
    }

    function paint(scale) {
        painted.width = canvas.width;
        painted.height = canvas.height;
        const c = painted.getContext("2d");
        c.setTransform(scale, 0, 0, scale, MARGIN * scale, MARGIN * scale);
        seed = 11;

        c.fillStyle = gradient(c, CENTER - 11, 0, CENTER + 11, 0, ["#4a2d1b", "#2f1a10", "#170c07"]);
        c.fillRect(CENTER - 10, 300, 20, GROUND - 302);
        for (let i = tiers.length - 1; i >= 0; i--) {
            if (i < tiers.length - 1) shadeBelow(c, tiers[i]);
            paintTier(c, tiers[i]);
        }
        ornaments.forEach((o) => ball(c, o.x, o.y, o.r, o.look));

        gift(c, 86, GROUND - 3, 38, 40, "green", "gold");
        gift(c, 215, GROUND - 3, 40, 44, "ivory", "wine");
        gift(c, 112, GROUND + 5, 42, 29, "wine", "gold");
        gift(c, 187, GROUND + 6, 34, 25, "wine", "gold");
        gift(c, 150, GROUND + 10, 64, 34, "gold", "wine", true);
    }

    function sprite(size, stops) {
        const c = document.createElement("canvas");
        c.width = c.height = size;
        const s = c.getContext("2d");
        const fill = s.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        stops.forEach(([at, color]) => fill.addColorStop(at, color));
        s.fillStyle = fill;
        s.fillRect(0, 0, size, size);
        return c;
    }
    const GLOW = sprite(64, [
        [0, "rgba(255, 250, 228, 1)"], [0.12, "rgba(255, 228, 156, 0.95)"],
        [0.3, "rgba(242, 176, 80, 0.3)"], [1, "rgba(230, 150, 60, 0)"]
    ]);
    const HALO = sprite(256, [
        [0, "rgba(240, 180, 96, 0.5)"], [0.35, "rgba(214, 140, 70, 0.22)"], [1, "rgba(180, 90, 50, 0)"]
    ]);

    function drawStar(brightness, time) {
        g.save();
        g.translate(CENTER, 32);
        g.globalCompositeOperation = "lighter";
        const halo = 58 + brightness * 80;
        g.globalAlpha = 0.4 + brightness * 0.5;
        g.drawImage(GLOW, -halo / 2, -halo / 2, halo, halo);
        if (brightness > 0) {
            g.globalAlpha = brightness * (0.55 + 0.15 * Math.sin(time * 2.2));
            for (const [w, h] of [[140, 4], [4, 140]]) g.drawImage(GLOW, -w / 2, -h / 2, w, h);
        }
        g.globalCompositeOperation = "source-over";
        g.globalAlpha = 1;
        // Ten facets, light and dark in turn
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * TURN - Math.PI / 2;
            const b = ((i + 1) / 10) * TURN - Math.PI / 2;
            const ra = i % 2 ? 7.6 : 19;
            const rb = i % 2 ? 19 : 7.6;
            g.fillStyle = i % 2 ? "#b98a3e" : "#f8e7ba";
            g.strokeStyle = g.fillStyle;
            g.lineWidth = 0.4; // closes the hairline between facets
            g.beginPath();
            g.moveTo(0, 0);
            g.lineTo(Math.cos(a) * ra, Math.sin(a) * ra);
            g.lineTo(Math.cos(b) * rb, Math.sin(b) * rb);
            g.closePath();
            g.fill();
            g.stroke();
        }
        g.restore();
    }

    let power = 0; // 0 = lights off, 1 = fully lit
    let ready = false;

    function draw(time) {
        if (!ready) return;
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.globalAlpha = 1;
        g.clearRect(0, 0, canvas.width, canvas.height);
        const scale = canvas.width / WIDTH;
        g.setTransform(scale, 0, 0, scale, MARGIN * scale, MARGIN * scale);

        if (power > 0) {
            g.globalAlpha = power;
            g.drawImage(HALO, -MARGIN, -40, WIDTH, HEIGHT - 20);
        }
        // Warm pool of light on the floor
        g.globalAlpha = 0.35 + power * 0.65;
        g.drawImage(HALO, -10, GROUND - 28, 320, 66);
        g.globalAlpha = 1;
        g.drawImage(painted, -MARGIN, -MARGIN, WIDTH, HEIGHT);

        g.globalCompositeOperation = "lighter";
        for (const bulb of bulbs) {
            // Lights come on from the bottom of the tree to the top
            const on = Math.max(0, Math.min(1, power * 2 - bulb.order));
            const twinkle = 0.82 + 0.18 * Math.sin(time * 2.4 + bulb.phase);
            if (on > 0) {
                g.globalAlpha = on * 0.16;
                g.drawImage(GLOW, bulb.x - 19, bulb.y - 19, 38, 38);
            }
            const size = (6 + on * 9) * bulb.size;
            g.globalAlpha = 0.34 + on * 0.66 * twinkle;
            g.drawImage(GLOW, bulb.x - size / 2, bulb.y - size / 2, size, size);
            // The bulb itself, painted over the green so it stays warm white
            g.globalCompositeOperation = "source-over";
            g.globalAlpha = 0.5 + on * 0.5 * twinkle;
            g.fillStyle = on > 0 ? "#fff2cd" : "#b59a68";
            g.beginPath();
            g.arc(bulb.x, bulb.y, (0.9 + on * 0.55) * bulb.size, 0, TURN);
            g.fill();
            g.globalCompositeOperation = "lighter";
        }
        g.globalCompositeOperation = "source-over";
        g.globalAlpha = 1;
        drawStar(Math.max(0, power * 2 - 1), time);
    }

    function resize() {
        const width = tree.clientWidth;
        if (!width) return;
        const scale = (width / 300) * Math.min(3, Math.max(1.5, window.devicePixelRatio || 1));
        const w = Math.round(WIDTH * scale);
        if (ready && canvas.width === w) return;
        canvas.width = w;
        canvas.height = Math.round(HEIGHT * scale);
        paint(scale);
        ready = true;
        draw(0);
    }

    let last = 0;
    function frame(now) {
        requestAnimationFrame(frame);
        // 30 frames a second is smooth for twinkling and easy on a phone battery
        if (now - last < 30 || !stage.classList.contains("active")) return;
        const step = Math.min(0.1, (now - last) / 1000);
        last = now;
        power = tree.classList.contains("lit") ? Math.min(1, power + step / 1.3) : 0;
        draw(calm.matches ? 0 : now / 1000);
    }

    // The letters on the gift need the page font
    const font = document.fonts ? document.fonts.load("600 15px 'Cormorant Garamond'", "HK") : Promise.resolve();
    font.catch(() => {}).then(() => {
        if (!ready) return;
        paint(canvas.width / WIDTH);
        draw(0);
    });

    new ResizeObserver(resize).observe(tree);
    resize();
    requestAnimationFrame(frame);
})();
