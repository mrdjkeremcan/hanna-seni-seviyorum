// The New Year tree on the opening: fir branches, ornaments and a garland of lights
// turning slowly in 3D on a canvas. script.js adds "lit" to #tree when it is tapped.
(() => {
    const tree = document.getElementById("tree");
    const stage = document.getElementById("s1");
    const canvas = document.getElementById("treeCanvas");
    const g = canvas.getContext("2d");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Drawing space is 300x384 with a margin around it, so the glow is never cut off.
    const MARGIN = 60;
    const TOP = 48;
    const BOTTOM = 318;
    const CENTER = 150;
    const TURN = Math.PI * 2;
    const radiusAt = (y) => 8 + ((y - TOP) / (BOTTOM - TOP)) * 112;

    // Same tree on every visit
    let seed = 7;
    const random = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
    };

    function sprite(width, height, paint) {
        const c = document.createElement("canvas");
        c.width = width;
        c.height = height;
        paint(c.getContext("2d"), width, height);
        return c;
    }

    // One fir branch pointing right; five versions from the dark back to the bright front
    const BRANCHES = [0.32, 0.5, 0.7, 0.88, 1.08].map((light) => sprite(180, 90, (c) => {
        const tone = (r, gr, b) => `rgb(${[r, gr, b].map((v) => Math.min(255, Math.round(v * light))).join()})`;
        c.lineCap = "round";
        c.strokeStyle = tone(58, 44, 30);
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(0, 45);
        c.lineTo(166, 45);
        c.stroke();
        for (let pass = 0; pass < 3; pass++) {
            for (let x = 4; x < 172; x += 3.2) {
                const reach = 34 * (1 - (x / 180) ** 2.2) + 7;
                for (const side of [-1, 1]) {
                    const length = reach * (0.7 + random() * 0.4) * (1 - pass * 0.16);
                    c.strokeStyle = [tone(20, 62, 44), tone(36, 94, 64), tone(78, 138, 98)][pass];
                    c.lineWidth = 2.1 - pass * 0.4;
                    c.beginPath();
                    c.moveTo(x, 45);
                    c.lineTo(x + length * 0.62, 45 + side * length * 0.82);
                    c.stroke();
                }
            }
        }
        // A little frost at the tip
        c.strokeStyle = `rgba(240, 246, 240, ${0.34 * light})`;
        c.lineWidth = 1.4;
        for (let i = 0; i < 26; i++) {
            const x = 96 + random() * 72;
            const y = 45 + (random() - 0.5) * 46 * (1 - (x - 96) / 110);
            c.beginPath();
            c.moveTo(x, y);
            c.lineTo(x + 6, y + (y > 45 ? 5 : -5));
            c.stroke();
        }
    }));

    const BALLS = [
        ["#fff6da", "#d9ae5f", "#6d4413"],
        ["#f0a3ad", "#8f1d39", "#2e0511"],
        ["#ffffff", "#e6d6bb", "#8b7452"]
    ].map(([shine, body, edge]) => sprite(64, 64, (c) => {
        const fill = c.createRadialGradient(23, 20, 1, 32, 32, 30);
        fill.addColorStop(0, shine);
        fill.addColorStop(0.38, body);
        fill.addColorStop(1, edge);
        c.fillStyle = fill;
        c.beginPath();
        c.arc(32, 32, 29, 0, TURN);
        c.fill();
        c.fillStyle = "rgba(255, 255, 255, 0.75)";
        c.beginPath();
        c.ellipse(22, 18, 5, 3, -0.7, 0, TURN);
        c.fill();
    }));

    const GLOW = sprite(64, 64, (c) => {
        const fill = c.createRadialGradient(32, 32, 0, 32, 32, 32);
        fill.addColorStop(0, "rgba(255, 250, 228, 1)");
        fill.addColorStop(0.13, "rgba(255, 226, 150, 0.95)");
        fill.addColorStop(0.32, "rgba(242, 176, 80, 0.32)");
        fill.addColorStop(1, "rgba(230, 150, 60, 0)");
        c.fillStyle = fill;
        c.fillRect(0, 0, 64, 64);
    });

    const items = [];
    const TIERS = 13;
    for (let tier = 0; tier < TIERS; tier++) {
        const y = TOP + 8 + ((BOTTOM - TOP - 8) * tier) / (TIERS - 1);
        const count = 9 + Math.round(tier * 2.6);
        for (let i = 0; i < count; i++) {
            items.push({
                kind: "branch",
                angle: ((i + random() * 0.6 + (tier % 2) * 0.5) / count) * TURN,
                y: y + (random() - 0.5) * 9,
                radius: radiusAt(y) * (0.9 + random() * 0.18)
            });
        }
    }
    const LIGHTS = 170;
    for (let i = 0; i < LIGHTS; i++) {
        const p = ((i + 0.5) / LIGHTS) ** 0.62;
        const y = TOP + 14 + p * (BOTTOM - TOP - 16);
        items.push({ kind: "light", angle: p * TURN * 7.5, y, radius: radiusAt(y) * 1.01, order: 1 - p, phase: random() * TURN });
    }
    for (let i = 0; i < 34; i++) {
        const p = ((i + 0.7) / 34) ** 0.6;
        const y = TOP + 26 + p * (BOTTOM - TOP - 26);
        items.push({ kind: "ball", angle: i * 2.39996, y, radius: radiusAt(y) * 0.97, size: 9 + random() * 6, look: i % 3 });
    }

    function drawStar(brightness, time) {
        const y = 36;
        g.save();
        g.translate(CENTER, y);
        g.globalCompositeOperation = "lighter";
        const halo = 60 + brightness * 90;
        g.globalAlpha = 0.45 + brightness * 0.5;
        g.drawImage(GLOW, -halo / 2, -halo / 2, halo, halo);
        if (brightness > 0) {
            g.globalAlpha = brightness * (0.6 + 0.15 * Math.sin(time * 2.2));
            for (const [w, h] of [[150, 4], [4, 150]]) g.drawImage(GLOW, -w / 2, -h / 2, w, h);
        }
        g.globalCompositeOperation = "source-over";
        g.globalAlpha = 1;
        // Ten facets, light and dark in turn
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * TURN - Math.PI / 2;
            const b = ((i + 1) / 10) * TURN - Math.PI / 2;
            const ra = i % 2 ? 8 : 20;
            const rb = i % 2 ? 20 : 8;
            g.fillStyle = i % 2 ? "#b98a3e" : "#f8e7ba";
            g.beginPath();
            g.moveTo(0, 0);
            g.lineTo(Math.cos(a) * ra, Math.sin(a) * ra);
            g.lineTo(Math.cos(b) * rb, Math.sin(b) * rb);
            g.fill();
        }
        g.restore();
    }

    let scale = 1;
    function resize() {
        const width = tree.clientWidth;
        if (!width) return;
        const ratio = Math.min(2, window.devicePixelRatio || 1);
        scale = (width / 300) * ratio;
        canvas.width = Math.round((300 + MARGIN * 2) * scale);
        canvas.height = Math.round((384 + MARGIN * 2) * scale);
        draw(0);
    }

    let turn = 0.4;
    let power = 0; // 0 = lights off, 1 = fully lit

    function draw(time) {
        g.setTransform(scale, 0, 0, scale, MARGIN * scale, MARGIN * scale);
        g.clearRect(-MARGIN, -MARGIN, 300 + MARGIN * 2, 384 + MARGIN * 2);

        if (power > 0) {
            g.globalAlpha = power * 0.5;
            g.drawImage(GLOW, -MARGIN, -30, 300 + MARGIN * 2, 420);
            g.globalAlpha = 1;
        }

        // Trunk, and a dark core so the sky does not show through
        g.fillStyle = "#24140d";
        g.fillRect(CENTER - 10, 300, 20, 68);
        g.fillStyle = "#06140e";
        g.beginPath();
        g.moveTo(CENTER, TOP);
        g.lineTo(CENTER + 82, BOTTOM + 4);
        g.lineTo(CENTER - 82, BOTTOM + 4);
        g.fill();

        for (const item of items) {
            const angle = item.angle + turn;
            item.cos = Math.cos(angle);
            item.sin = Math.sin(angle);
            item.depth = item.sin * item.radius + (item.kind === "branch" ? 0 : 9);
        }
        items.sort((a, b) => a.depth - b.depth);

        for (const item of items) {
            const { cos, sin, radius } = item;
            const x = CENTER + cos * radius;
            const y = item.y + sin * radius * 0.13;
            if (item.kind === "branch") {
                const fromX = CENTER + cos * radius * 0.12;
                const fromY = item.y - radius * 0.16;
                const dx = x - fromX;
                const dy = y + radius * 0.1 - fromY;
                const length = Math.max(Math.hypot(dx, dy), radius * 0.3) * 1.08;
                const thick = 15 + radius * 0.24;
                g.save();
                g.translate(fromX, fromY);
                g.rotate(Math.atan2(dy, dx));
                g.drawImage(BRANCHES[Math.min(4, Math.floor((sin + 1) * 2.5))], 0, -thick / 2, length, thick);
                g.restore();
            } else if (sin < -0.35) {
                continue;
            } else if (item.kind === "ball") {
                const size = item.size * (0.86 + sin * 0.2);
                g.globalAlpha = Math.min(1, (sin + 0.35) * 4);
                g.drawImage(BALLS[item.look], x - size / 2, y - size / 2 + 5, size, size);
                g.globalAlpha = 1;
            } else {
                // Lights come on from the bottom of the tree to the top
                const on = Math.max(0, Math.min(1, power * 1.6 - item.order * 0.6));
                const twinkle = 0.78 + 0.22 * Math.sin(time * 3 + item.phase);
                const size = (5 + on * 15) * (0.8 + sin * 0.25);
                g.globalCompositeOperation = "lighter";
                g.globalAlpha = Math.min(1, (sin + 0.35) * 3) * (0.3 + on * 0.7 * twinkle);
                g.drawImage(GLOW, x - size / 2, y - size / 2, size, size);
                g.globalCompositeOperation = "source-over";
                g.globalAlpha = 1;
            }
        }
        drawStar(Math.max(0, power * 2 - 1), time);
    }

    let last = 0;
    function frame(now) {
        requestAnimationFrame(frame);
        // 30 frames a second is smooth at this speed and easy on a phone battery
        if (now - last < 30 || !stage.classList.contains("active")) return;
        const step = Math.min(0.1, (now - last) / 1000);
        last = now;
        const lit = tree.classList.contains("lit");
        power = lit ? Math.min(1, power + step / 1.3) : 0;
        if (!calm.matches) turn += step * (0.16 + power * 0.5);
        draw(calm.matches ? 0 : now / 1000);
    }

    new ResizeObserver(resize).observe(tree);
    resize();
    requestAnimationFrame(frame);
})();
