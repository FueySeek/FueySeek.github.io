(function () {
    "use strict";

    const FESTIVALS = [
        { id: "spring", lunar: [1, 1], before: 1, after: 6 },
        { id: "lantern", lunar: [1, 15], before: 1, after: 1 },
        { id: "dragon", lunar: [5, 5], before: 1, after: 1 },
        { id: "qixi", lunar: [7, 7], before: 0, after: 0 },
        { id: "midautumn", lunar: [8, 15], before: 1, after: 1 },
        { id: "newyear", solar: [1, 1], before: 1, after: 1 },
        { id: "national", solar: [10, 1], before: 0, after: 6 },
        { id: "halloween", solar: [10, 31], before: 1, after: 1 },
        { id: "christmas", solar: [12, 25], before: 1, after: 1 }
    ];

    const TEXT = {
        spring: {
            en: ["Spring Festival", "Wishing you a joyful and prosperous Lunar New Year."],
            zh: ["春节", "新春快乐，愿新岁胜旧年，万事皆如愿。"],
            "zh-Hant": ["春節", "新春快樂，願新歲勝舊年，萬事皆如願。"],
            lzh: ["春節", "新歲伊始，萬象更新。"],
            ja: ["春節", "新春のお慶びを申し上げます。良い一年になりますように。"]
        },
        lantern: {
            en: ["Lantern Festival", "May the lanterns light your way to a bright and gentle year."],
            zh: ["元宵节", "花灯映月，愿你所求皆如愿，所行皆坦途。"],
            "zh-Hant": ["元宵節", "花燈映月，願你所求皆如願，所行皆坦途。"],
            lzh: ["元宵", "燈月交輝，闔家安樂。"],
            ja: ["元宵節", "灯りがあなたの道を照らしますように。"]
        },
        dragon: {
            en: ["Dragon Boat Festival", "May the dragon boat carry away worries and bring you health."],
            zh: ["端午节", "粽香情浓，愿龙舟带走烦忧，留下安康。"],
            "zh-Hant": ["端午節", "粽香情濃，願龍舟帶走煩憂，留下安康。"],
            lzh: ["端午", "龍舟競渡，安康順遂。"],
            ja: ["端午の節句", "健やかな一年になりますように。"]
        },
        qixi: {
            en: ["Qixi Festival", "May the starry bridge lead you to the one your heart calls home."],
            zh: ["七夕", "星河为证，鹊桥为媒，愿有情人终成眷属。"],
            "zh-Hant": ["七夕", "星河為證，鵲橋為媒，願有情人終成眷屬。"],
            lzh: ["七夕", "星河鵲橋，良緣天成。"],
            ja: ["七夕", "星の橋の下で、素敵な出会いがありますように。"]
        },
        midautumn: {
            en: ["Mid-Autumn Festival", "May the full moon bring reunion, peace and quiet joy."],
            zh: ["中秋节", "月圆人团圆，愿清辉所照，皆是平安喜乐。"],
            "zh-Hant": ["中秋節", "月圓人團圓，願清輝所照，皆是平安喜樂。"],
            lzh: ["中秋", "月圓人聚，清輝共賞。"],
            ja: ["中秋節", "満月のように心が満たされますように。"]
        },
        newyear: {
            en: ["New Year", "A fresh year, a fresh start. May every day shine."],
            zh: ["元旦", "一元复始，万象更新，愿你新的一年闪闪发光。"],
            "zh-Hant": ["元旦", "一元復始，萬象更新，願你新的一年閃閃發光。"],
            lzh: ["元旦", "一元復始，萬象更新。"],
            ja: ["元日", "新しい一年が素晴らしいものになりますように。"]
        },
        national: {
            en: ["National Day", "Wishing the land prosperity and every home peace."],
            zh: ["国庆节", "愿山河锦绣，国泰民安，人间皆安。"],
            "zh-Hant": ["國慶節", "願山河錦繡，國泰民安，人間皆安。"],
            lzh: ["國慶", "山河錦繡，國泰民安。"],
            ja: ["国慶節", "平和で豊かな日々が続きますように。"]
        },
        halloween: {
            en: ["Halloween", "Trick or treat. Have a delightfully spooky night."],
            zh: ["万圣节", "不给糖就捣蛋，愿你今晚奇趣又尽兴。"],
            "zh-Hant": ["萬聖節", "不給糖就搗蛋，願你今晚奇趣又盡興。"],
            lzh: ["萬聖", "異夜奇趣，糖甜鬼趣。"],
            ja: ["ハロウィン", "楽しい夜をお過ごしください。"]
        },
        christmas: {
            en: ["Christmas", "Merry Christmas. May your winter be warm and bright."],
            zh: ["圣诞节", "圣诞快乐，愿灯火可亲，岁暮安暖。"],
            "zh-Hant": ["聖誕節", "聖誕快樂，願燈火可親，歲暮安暖。"],
            lzh: ["聖誕", "燈火可親，歲暮安暖。"],
            ja: ["クリスマス", "メリークリスマス。温かな冬をお過ごしください。"]
        }
    };

    const MARK = {
        en: "Seasonal easter egg",
        zh: "节日彩蛋",
        "zh-Hant": "節日彩蛋",
        lzh: "佳節彩蛋",
        ja: "季節の彩蛋",
        ko: "시즌 이스터에그",
        fr: "Easter egg de saison",
        de: "Saisonales Easter Egg",
        es: "Huevo de Pascua de temporada",
        ru: "Сезонный пасхальный яйцо",
        ar: "بيضة عيد فصح موسمية"
    };

    const SCENES = {
        spring: sceneSpring,
        lantern: sceneLantern,
        dragon: sceneDragon,
        qixi: sceneQixi,
        midautumn: sceneMidautumn,
        newyear: sceneNewyear,
        national: sceneNational,
        halloween: sceneHalloween,
        christmas: sceneChristmas
    };

    const PARTICLES = {
        spring: [
            { cls: "petal", count: 22, min: 7, max: 14, colors: ["#ffb3c8", "#ffd6e0", "#ff8fab"] },
            { cls: "glow", count: 12, min: 0, max: 0, colors: ["#ffd166", "#ffb703"] }
        ],
        lantern: [
            { cls: "glow", count: 26, min: 0, max: 0, colors: ["#ffd166", "#ff9a5c"] },
            { cls: "star", count: 20, min: 0, max: 0, colors: ["#ffe9c7"] }
        ],
        dragon: [
            { cls: "leaf", count: 14, min: 7, max: 13, colors: ["#f2c14e", "#9ed6a8"] },
            { cls: "star", count: 12, min: 0, max: 0, colors: ["#ffe9c7"] }
        ],
        qixi: [
            { cls: "star", count: 46, min: 0, max: 0, colors: ["#ffffff"] },
            { cls: "petal", count: 10, min: 6, max: 11, colors: ["#ffc2e2", "#d9c9ff"] }
        ],
        midautumn: [
            { cls: "star", count: 26, min: 0, max: 0, colors: ["#fff3d6"] },
            { cls: "petal", count: 18, min: 6, max: 12, colors: ["#ffe0a3", "#ffd166"] }
        ],
        newyear: [
            { cls: "star", count: 30, min: 0, max: 0, colors: ["#ffffff"] },
            { cls: "glow", count: 14, min: 0, max: 0, colors: ["#66d9ff", "#a8ecff"] }
        ],
        national: [
            { cls: "leaf", count: 22, min: 6, max: 12, colors: ["#ffcc33", "#ff8a65", "#ffd166"] },
            { cls: "star", count: 14, min: 0, max: 0, colors: ["#fff3d6"] }
        ],
        halloween: [
            { cls: "star", count: 20, min: 0, max: 0, colors: ["#e9d5ff"] },
            { cls: "leaf", count: 16, min: 6, max: 12, colors: ["#e86a17", "#b06a2a"] }
        ],
        christmas: [
            { cls: "snow", count: 44, min: 2, max: 6, colors: ["#ffffff"] },
            { cls: "star", count: 18, min: 0, max: 0, colors: ["#ffffff"] }
        ]
    };

    const LUNAR_CACHE = new Map();
    let lunarFormatter = null;

    try {
        lunarFormatter = new Intl.DateTimeFormat("en-u-ca-chinese", { month: "numeric", day: "numeric" });
    } catch (e) {
        lunarFormatter = null;
    }

    function rnd(min, max) {
        return min + Math.random() * (max - min);
    }

    function svg(inner) {
        return `<svg class="festival-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
    }

    function stars(count, color, maxY) {
        let out = "";
        for (let i = 0; i < count; i++) {
            const x = rnd(0, 1600).toFixed(1);
            const y = rnd(0, maxY).toFixed(1);
            const r = rnd(0.7, 2.1).toFixed(2);
            const o = rnd(0.35, 0.95).toFixed(2);
            const d = (-Math.random() * 4).toFixed(2);
            out += `<circle class="fest-twinkle" cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${o}" style="animation-delay:${d}s"/>`;
        }
        return out;
    }

    function firework(cx, cy, radius, color, delay) {
        let rays = "";
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const r1 = radius * 0.24;
            const r2 = radius * (0.82 + Math.random() * 0.24);
            const x1 = (cx + Math.cos(a) * r1).toFixed(1);
            const y1 = (cy + Math.sin(a) * r1).toFixed(1);
            const x2 = (cx + Math.cos(a) * r2).toFixed(1);
            const y2 = (cy + Math.sin(a) * r2).toFixed(1);
            rays += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`;
        }
        return `<g class="fest-twinkle" style="animation-delay:${delay}s"><circle cx="${cx}" cy="${cy}" r="${radius}" fill="${color}" opacity=".1"/>${rays}<circle cx="${cx}" cy="${cy}" r="4" fill="#fff"/></g>`;
    }

    function sceneSpring() {
        const blossoms = [[70, 140], [128, 104], [186, 168], [252, 132], [318, 196], [386, 152], [452, 214], [520, 180], [588, 242], [656, 206], [724, 266], [792, 230]];
        const flowers = blossoms.map(([x, y], i) =>
            `<g class="fest-float" style="animation-delay:${(-i * 0.35).toFixed(2)}s"><circle cx="${x}" cy="${y}" r="${7 + (i % 3) * 2}" fill="#ffc2d1"/><circle cx="${x - 4}" cy="${y - 3}" r="4" fill="#ffe6ee"/><circle cx="${x + 5}" cy="${y + 2}" r="3.2" fill="#ff9fb8"/></g>`
        ).join("");
        const lanterns = [[1080, 130, 54], [1250, 176, 44], [1410, 142, 50], [1510, 210, 36]].map(([x, y, r], i) => `
            <g class="fest-lantern" style="animation-delay:${(-i * 0.7).toFixed(2)}s">
                <line x1="${x}" y1="0" x2="${x}" y2="${y - r}" stroke="#2a1414" stroke-width="2" opacity=".7"/>
                <rect x="${x - 10}" y="${y - r - 8}" width="20" height="8" rx="2" fill="#ffcf6b"/>
                <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.12}" fill="#d92b3a"/>
                <ellipse cx="${x - r * 0.36}" cy="${y}" rx="${r * 0.22}" ry="${r * 1.02}" fill="#ff8a72" opacity=".55"/>
                <rect x="${x - 9}" y="${y + r * 1.06}" width="18" height="7" rx="2" fill="#ffcf6b"/>
                <line x1="${x}" y1="${y + r * 1.12}" x2="${x}" y2="${y + r * 1.12 + 26}" stroke="#ffcf6b" stroke-width="2"/>
                <path d="M${x - 7} ${y + r * 1.12 + 26} L${x} ${y + r * 1.12 + 40} L${x + 7} ${y + r * 1.12 + 26}" fill="#ffcf6b"/>
            </g>`).join("");
        return svg(`
            <defs>
                <linearGradient id="springSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#22070f"/>
                    <stop offset=".52" stop-color="#701a2a"/>
                    <stop offset="1" stop-color="#c2452f"/>
                </linearGradient>
                <radialGradient id="springMoon"><stop offset="0" stop-color="#ffe6b0" stop-opacity=".95"/><stop offset=".55" stop-color="#ffcf6b" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
                <linearGradient id="springMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c2452f" stop-opacity="0"/><stop offset="1" stop-color="#2a0a12" stop-opacity=".9"/></linearGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#springSky)"/>
            ${stars(46, "#ffe9c7", 470)}
            <circle cx="1180" cy="220" r="170" fill="url(#springMoon)"/>
            <circle cx="1180" cy="220" r="88" fill="#ffe6b0" opacity=".9"/>
            <path d="M0 560 L180 400 L330 520 L500 350 L700 540 L900 420 L1090 560 L1260 440 L1440 550 L1600 480 L1600 900 L0 900 Z" fill="#330e18" opacity=".7"/>
            <path d="M0 660 L220 540 L420 640 L640 520 L900 660 L1120 560 L1360 670 L1600 590 L1600 900 L0 900 Z" fill="#1d0a10" opacity=".85"/>
            ${firework(980, 250, 120, "#ffd166", -0.4)}
            ${firework(1330, 300, 90, "#ff8fab", -1.7)}
            <g opacity=".92">
                <path d="M0 690 L130 630 L260 700 L260 900 L0 900 Z" fill="#16070b"/>
                <path d="M1320 700 L1450 640 L1600 720 L1600 900 L1320 900 Z" fill="#16070b"/>
                <rect x="40" y="740" width="26" height="34" fill="#ffcf6b" opacity=".55"/>
                <rect x="96" y="760" width="26" height="34" fill="#ffcf6b" opacity=".4"/>
                <rect x="1388" y="760" width="26" height="34" fill="#ffcf6b" opacity=".5"/>
                <rect x="1450" y="736" width="26" height="34" fill="#ffcf6b" opacity=".38"/>
            </g>
            <g class="fest-sway" style="transform-origin:0 0">
                <path d="M-20 80 C 140 130, 250 110, 380 210 C 470 280, 560 250, 660 300 C 740 340, 800 310, 860 340" stroke="#2a1414" stroke-width="16" fill="none" stroke-linecap="round"/>
                <path d="M-20 90 C 140 140, 250 120, 380 220 C 470 290, 560 260, 660 310 C 740 350, 800 320, 860 350" stroke="#4a2424" stroke-width="5" fill="none" stroke-linecap="round"/>
                ${flowers}
            </g>
            ${lanterns}
            <rect y="620" width="1600" height="280" fill="url(#springMist)"/>
        `);
    }

    function sceneLantern() {
        const floating = [[280, 700, 30], [420, 760, 22], [610, 720, 26], [820, 780, 20], [1010, 730, 28], [1250, 770, 22], [1420, 700, 32]].map(([x, y, r], i) => `
            <g class="fest-float" style="animation-delay:${(-i * 0.5).toFixed(2)}s">
                <ellipse cx="${x}" cy="${y}" rx="${r * 2.6}" ry="${r * 0.5}" fill="#ffcf6b" opacity=".14"/>
                <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.9}" fill="#ffb703" opacity=".92"/>
                <ellipse cx="${x}" cy="${y - r * 0.15}" rx="${r * 0.55}" ry="${r * 0.55}" fill="#fff3c4" opacity=".8"/>
                <path d="M${x - r} ${y + r * 0.9} L${x + r} ${y + r * 0.9}" stroke="#c8102e" stroke-width="2" opacity=".6"/>
            </g>`).join("");
        const hanging = [[180, 90, 46], [420, 140, 36], [700, 84, 40], [1180, 120, 44], [1430, 90, 50]].map(([x, y, r], i) => `
            <g class="fest-lantern" style="animation-delay:${(-i * 0.55).toFixed(2)}s">
                <line x1="${x}" y1="0" x2="${x}" y2="${y - r}" stroke="#2b2447" stroke-width="2"/>
                <rect x="${x - 9}" y="${y - r - 7}" width="18" height="7" rx="2" fill="#ffd166"/>
                <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#e8543f"/>
                <ellipse cx="${x - r * 0.34}" cy="${y}" rx="${r * 0.2}" ry="${r}" fill="#ffb08a" opacity=".6"/>
                <rect x="${x - 8}" y="${y + r * 1.08}" width="16" height="6" rx="2" fill="#ffd166"/>
                <line x1="${x}" y1="${y + r * 1.14}" x2="${x}" y2="${y + r * 1.14 + 22}" stroke="#ffd166" stroke-width="2"/>
            </g>`).join("");
        return svg(`
            <defs>
                <linearGradient id="lanternSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120f2e"/><stop offset=".6" stop-color="#35265a"/><stop offset="1" stop-color="#6b3f5a"/></linearGradient>
                <radialGradient id="lanternMoon"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".6" stop-color="#ffd166" stop-opacity=".4"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
                <linearGradient id="lanternRiver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3560"/><stop offset="1" stop-color="#0d0a1c"/></linearGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#lanternSky)"/>
            ${stars(70, "#ffe9c7", 620)}
            <circle cx="1280" cy="170" r="150" fill="url(#lanternMoon)"/>
            <circle cx="1280" cy="170" r="76" fill="#fff3c4" opacity=".92"/>
            <path d="M0 560 L240 430 L430 560 L640 400 L860 570 L1080 450 L1300 580 L1480 470 L1600 540 L1600 660 L0 660 Z" fill="#201a3d" opacity=".8"/>
            <rect y="640" width="1600" height="260" fill="url(#lanternRiver)"/>
            <g opacity=".45" stroke="#c9b8ff" stroke-width="2" fill="none">
                <path d="M160 700 q90 -14 180 0 t180 0 t180 0 t180 0 t180 0 t180 0"/>
                <path d="M120 760 q90 -14 180 0 t180 0 t180 0 t180 0 t180 0 t180 0"/>
                <path d="M200 820 q90 -14 180 0 t180 0 t180 0 t180 0 t180 0"/>
            </g>
            <g opacity=".75" fill="#0b0818">
                <path d="M180 640 q210 -120 420 0 l0 26 q-210 -84 -420 0 Z"/>
                <path d="M1000 640 q210 -120 420 0 l0 26 q-210 -84 -420 0 Z"/>
                <rect x="180" y="640" width="16" height="120"/>
                <rect x="584" y="640" width="16" height="120"/>
                <rect x="1000" y="640" width="16" height="120"/>
                <rect x="1404" y="640" width="16" height="120"/>
            </g>
            ${floating}
            ${hanging}
        `);
    }

    function sceneDragon() {
        const paddlers = Array.from({ length: 9 }, (_, i) => {
            const x = 580 + i * 66;
            return `<g class="fest-float" style="animation-delay:${(-i * 0.2).toFixed(2)}s"><circle cx="${x}" cy="540" r="13" fill="#3a2418"/><path d="M${x - 12} 560 q12 -8 24 0 l-2 16 h-20 Z" fill="#c8102e" opacity=".9"/><line x1="${x + 22}" y1="548" x2="${x + 68}" y2="610" stroke="#8a5a2b" stroke-width="4"/></g>`;
        }).join("");
        const reeds = Array.from({ length: 14 }, (_, i) => {
            const x = 40 + i * 24;
            const h = 100 + (i % 5) * 28;
            return `<path d="M${x} 720 q${(i % 2 ? -1 : 1) * 14} ${-h * 0.55} 0 ${-h}" stroke="#31594a" stroke-width="4" fill="none" opacity=".8"/><ellipse cx="${x + (i % 2 ? -6 : 6)}" cy="${720 - h}" rx="4" ry="12" fill="#8a6b3a" opacity=".8"/>`;
        }).join("");
        return svg(`
            <defs>
                <linearGradient id="dragonSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e5364"/><stop offset=".45" stop-color="#e8926a"/><stop offset="1" stop-color="#f6d6a8"/></linearGradient>
                <linearGradient id="dragonRiver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7a78"/><stop offset="1" stop-color="#0d3038"/></linearGradient>
                <radialGradient id="dragonSun"><stop offset="0" stop-color="#fff1c9"/><stop offset=".55" stop-color="#ffcf6b" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#dragonSky)"/>
            <circle cx="1260" cy="230" r="160" fill="url(#dragonSun)"/>
            <circle cx="1260" cy="230" r="72" fill="#fff1c9" opacity=".85"/>
            <path d="M0 520 L220 360 L410 500 L620 330 L820 510 L1040 390 L1240 520 L1430 420 L1600 500 L1600 620 L0 620 Z" fill="#244b52" opacity=".55"/>
            <rect y="600" width="1600" height="300" fill="url(#dragonRiver)"/>
            <g opacity=".4" stroke="#a8e6d8" stroke-width="2" fill="none">
                <path d="M100 690 q110 -18 220 0 t220 0 t220 0 t220 0 t220 0 t220 0"/>
                <path d="M60 760 q110 -18 220 0 t220 0 t220 0 t220 0 t220 0 t220 0"/>
                <path d="M140 830 q110 -18 220 0 t220 0 t220 0 t220 0 t220 0"/>
            </g>
            <g class="fest-drift">
                <path d="M470 620 C540 590 700 585 860 600 C1010 614 1110 646 1160 690 L1090 720 C980 686 820 672 690 676 C590 680 500 700 440 730 Z" fill="#2b1a12"/>
                <path d="M470 620 C430 596 390 592 350 606 C326 615 320 640 338 654 L382 646 L400 666 L440 664 L462 642 Z" fill="#e8b24a"/>
                <path d="M350 606 C338 580 346 556 370 552 C392 548 408 564 408 586 L390 596 L376 578 L360 600 Z" fill="#f2c14e"/>
                <circle cx="386" cy="584" r="4" fill="#1b1210"/>
                <path d="M338 654 C352 676 382 682 404 672" stroke="#c8102e" stroke-width="8" fill="none"/>
                <path d="M560 620 L600 590 L640 620 Z" fill="#c8102e"/>
                <path d="M760 614 L800 586 L840 616 Z" fill="#c8102e"/>
                <path d="M960 618 L1000 592 L1040 620 Z" fill="#c8102e"/>
                <path d="M1090 720 C1140 700 1150 670 1160 690 L1120 730 Z" fill="#e8b24a"/>
            </g>
            ${paddlers}
            <ellipse cx="800" cy="700" rx="360" ry="22" fill="#0a2429" opacity=".5"/>
            ${reeds}
        `);
    }

    function sceneQixi() {
        let bridge = "";
        for (let i = 0; i <= 16; i++) {
            const x = 420 + i * 46;
            const y = 610 - Math.sin((i / 16) * Math.PI) * 150;
            bridge += `<path d="M${x - 10} ${y} Q${x - 5} ${y - 9} ${x} ${y} Q${x + 5} ${y - 9} ${x + 10} ${y}" stroke="#e6dcff" stroke-width="2.4" fill="none" opacity=".9"/>`;
        }
        return svg(`
            <defs>
                <linearGradient id="qixiSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0722"/><stop offset=".55" stop-color="#2a1854"/><stop offset="1" stop-color="#563272"/></linearGradient>
                <linearGradient id="qixiWay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b79bff" stop-opacity="0"/><stop offset=".5" stop-color="#d9c9ff" stop-opacity=".55"/><stop offset="1" stop-color="#b79bff" stop-opacity="0"/></linearGradient>
                <filter id="qixiBlur"><feGaussianBlur stdDeviation="16"/></filter>
            </defs>
            <rect width="1600" height="900" fill="url(#qixiSky)"/>
            ${stars(120, "#ffffff", 800)}
            <g transform="rotate(-17 800 470)" opacity=".55" filter="url(#qixiBlur)">
                <ellipse cx="800" cy="470" rx="900" ry="105" fill="url(#qixiWay)"/>
            </g>
            <g transform="rotate(-17 800 470)" opacity=".5">
                <ellipse cx="800" cy="470" rx="760" ry="46" fill="url(#qixiWay)"/>
            </g>
            <circle class="fest-twinkle" cx="560" cy="330" r="40" fill="#d9c9ff" opacity=".18"/>
            <circle class="fest-twinkle" cx="560" cy="330" r="7" fill="#ffffff"/>
            <circle class="fest-twinkle" cx="1080" cy="280" r="46" fill="#ffc2e2" opacity=".18" style="animation-delay:-1.4s"/>
            <circle class="fest-twinkle" cx="1080" cy="280" r="8" fill="#ffe3f0" style="animation-delay:-1.4s"/>
            ${bridge}
            <path d="M360 640 Q800 430 1240 640" stroke="#b79bff" stroke-width="2" fill="none" opacity=".25" stroke-dasharray="5 10"/>
            <path d="M0 720 L220 640 L430 720 L640 650 L860 730 L1080 650 L1300 730 L1500 660 L1600 700 L1600 900 L0 900 Z" fill="#120b28" opacity=".75"/>
            <g opacity=".35" fill="#b79bff">
                <ellipse cx="300" cy="760" rx="220" ry="30"/>
                <ellipse cx="1280" cy="790" rx="260" ry="34"/>
            </g>
        `);
    }

    function sceneMidautumn() {
        const osmanthus = Array.from({ length: 26 }, (_, i) => {
            const x = 60 + (i % 7) * 34 + Math.sin(i) * 10;
            const y = 90 + Math.floor(i / 7) * 30 + Math.cos(i) * 8;
            return `<circle class="fest-twinkle" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2.4 + (i % 3)).toFixed(1)}" fill="#ffd166" opacity=".85" style="animation-delay:${(-(i % 5) * 0.6).toFixed(1)}s"/>`;
        }).join("");
        const lanterns = [[420, 690, 34], [560, 740, 26], [1220, 720, 30], [1360, 680, 38]].map(([x, y, r], i) =>
            `<g class="fest-float" style="animation-delay:${(-i * 0.6).toFixed(2)}s"><rect x="${x - 9}" y="${y - r - 8}" width="18" height="7" rx="2" fill="#ffcf6b"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#ff9a5c" opacity=".9"/><rect x="${x - 8}" y="${y + r * 1.08}" width="16" height="6" rx="2" fill="#ffcf6b"/></g>`
        ).join("");
        return svg(`
            <defs>
                <linearGradient id="midSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081226"/><stop offset=".55" stop-color="#1b2c52"/><stop offset="1" stop-color="#41547c"/></linearGradient>
                <radialGradient id="midMoon"><stop offset="0" stop-color="#fff7d9" stop-opacity=".98"/><stop offset=".62" stop-color="#ffe6a3" stop-opacity=".72"/><stop offset="1" stop-color="#ffe6a3" stop-opacity="0"/></radialGradient>
                <radialGradient id="midMoonBody"><stop offset="0" stop-color="#fffdf2"/><stop offset=".72" stop-color="#ffedb8"/><stop offset="1" stop-color="#f5d488"/></radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#midSky)"/>
            ${stars(80, "#fff3d6", 680)}
            <circle cx="1120" cy="300" r="300" fill="url(#midMoon)" opacity=".85"/>
            <circle cx="1120" cy="300" r="204" fill="url(#midMoonBody)"/>
            <g fill="#e8bf7a" opacity=".28">
                <circle cx="1060" cy="255" r="30"/>
                <circle cx="1150" cy="220" r="20"/>
                <circle cx="1190" cy="330" r="38"/>
                <circle cx="1060" cy="370" r="22"/>
                <circle cx="1120" cy="430" r="16"/>
            </g>
            <g opacity=".24" fill="#c9d7f5">
                <path d="M180 370 q120 -60 250 -8 q80 28 160 4 q-50 52 -180 44 q-140 -8 -230 -40 Z"/>
                <path d="M720 480 q110 -44 230 -6 q70 24 140 2 q-44 46 -164 38 q-128 -8 -206 -34 Z"/>
            </g>
            <g class="fest-sway" style="transform-origin:0 0">
                <path d="M-20 80 C 120 130, 220 110, 330 190 C 410 250, 470 230, 540 270" stroke="#1d140f" stroke-width="13" fill="none" stroke-linecap="round"/>
                ${osmanthus}
            </g>
            <g opacity=".85" fill="#0c1120">
                <path d="M0 700 L180 650 L360 710 L360 900 L0 900 Z"/>
                <path d="M1240 720 L1420 660 L1600 730 L1600 900 L1240 900 Z"/>
                <path d="M330 760 L560 700 L790 770 L790 900 L330 900 Z" fill="#0a0f1c"/>
                <rect x="430" y="790" width="26" height="36" fill="#ffcf6b" opacity=".5"/>
                <rect x="520" y="806" width="26" height="36" fill="#ffcf6b" opacity=".36"/>
                <rect x="610" y="784" width="26" height="36" fill="#ffcf6b" opacity=".5"/>
            </g>
            <g class="fest-float" transform="translate(950 690)">
                <path d="M-28 0 c-16 0 -28 14 -28 30 c0 18 14 30 32 30 h46 c15 0 26 -11 26 -25 c0 -11 -7 -19 -18 -23 l4 -42 c1 -7 -6 -11 -12 -8 l-8 4 l-9 -38 c-2 -7 -10 -7 -12 0 l-7 34 c-8 4 -13 12 -13 22 Z" fill="#e8ecff" opacity=".7"/>
                <circle cx="-4" cy="30" r="3.4" fill="#8fa2c9"/>
                <path d="M-54 58 q-12 10 -4 22" stroke="#e8ecff" stroke-width="4" fill="none" opacity=".7"/>
            </g>
            ${lanterns}
        `);
    }

    function sceneNewyear() {
        return svg(`
            <defs>
                <linearGradient id="newSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030b1c"/><stop offset=".55" stop-color="#0b2a52"/><stop offset="1" stop-color="#1d4f78"/></linearGradient>
                <linearGradient id="newGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb5ff" stop-opacity="0"/><stop offset="1" stop-color="#6fb5ff" stop-opacity=".26"/></linearGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#newSky)"/>
            ${stars(90, "#ffffff", 560)}
            <circle cx="340" cy="180" r="120" fill="#6fb5ff" opacity=".12"/>
            <circle cx="340" cy="180" r="58" fill="#dbefff" opacity=".55"/>
            ${firework(430, 260, 150, "#66d9ff", -0.3)}
            ${firework(850, 170, 120, "#a8ecff", -1.5)}
            ${firework(1280, 280, 165, "#6fb5ff", -2.6)}
            <g opacity=".88" fill="#050d1c">
                <path d="M0 760 L90 700 L180 760 L180 900 L0 900 Z"/>
                <path d="M200 720 L300 640 L400 720 L400 900 L200 900 Z"/>
                <path d="M430 780 L520 710 L610 780 L610 900 L430 900 Z"/>
                <path d="M640 690 L700 640 L760 690 L760 900 L640 900 Z"/>
                <path d="M800 760 L900 680 L1000 760 L1000 900 L800 900 Z"/>
                <path d="M1030 720 L1120 660 L1210 720 L1210 900 L1030 900 Z"/>
                <path d="M1240 760 L1340 690 L1440 760 L1440 900 L1240 900 Z"/>
                <path d="M1470 700 L1560 650 L1600 680 L1600 900 L1470 900 Z"/>
            </g>
            <g fill="#ffd166" opacity=".55">
                <rect x="110" y="790" width="14" height="20"/><rect x="146" y="812" width="14" height="20"/>
                <rect x="232" y="760" width="14" height="20"/><rect x="286" y="790" width="14" height="20"/>
                <rect x="470" y="810" width="14" height="20"/><rect x="520" y="784" width="14" height="20"/>
                <rect x="666" y="730" width="14" height="20"/><rect x="700" y="760" width="14" height="20"/>
                <rect x="840" y="800" width="14" height="20"/><rect x="900" y="776" width="14" height="20"/>
                <rect x="1070" y="760" width="14" height="20"/><rect x="1130" y="786" width="14" height="20"/>
                <rect x="1300" y="800" width="14" height="20"/><rect x="1360" y="776" width="14" height="20"/>
            </g>
            <g transform="translate(720 780)" fill="#081527">
                <rect x="-8" y="-240" width="16" height="240"/>
                <circle cx="0" cy="-258" r="72"/>
                <circle cx="0" cy="-258" r="58" fill="#dbefff" opacity=".16"/>
                <path d="M0 -316 L0 -200 M-58 -258 L58 -258" stroke="#dbefff" stroke-width="4" opacity=".5"/>
                <path d="M0 -258 L0 -300 M0 -258 L38 -242" stroke="#dbefff" stroke-width="4" opacity=".75"/>
                <circle cx="0" cy="-258" r="5" fill="#ffd166"/>
            </g>
            <rect y="620" width="1600" height="280" fill="url(#newGlow)"/>
        `);
    }

    function sceneNational() {
        const flags = [[220, 300], [1340, 340]].map(([x, y], i) => `
            <g class="fest-float" style="animation-delay:${(-i * 0.8).toFixed(2)}s">
                <line x1="${x}" y1="${y}" x2="${x}" y2="${y + 240}" stroke="#6b2b1f" stroke-width="6"/>
                <path d="M${x} ${y} q60 -26 120 0 t120 0 l0 86 q-60 26 -120 0 t-120 0 Z" fill="#d71920"/>
                <g fill="#ffcc33">
                    <circle cx="${x + 40}" cy="${y + 26}" r="5"/>
                    <circle cx="${x + 62}" cy="${y + 14}" r="3"/>
                    <circle cx="${x + 76}" cy="${y + 34}" r="3"/>
                    <circle cx="${x + 62}" cy="${y + 54}" r="3"/>
                    <circle cx="${x + 44}" cy="${y + 58}" r="3"/>
                </g>
            </g>`).join("");
        const balloons = [[420, 250], [500, 180], [1180, 210], [1260, 280]].map(([x, y], i) =>
            `<g class="fest-float" style="animation-delay:${(-i * 0.5).toFixed(2)}s"><ellipse cx="${x}" cy="${y}" rx="26" ry="32" fill="${i % 2 ? "#ffcc33" : "#ff8a65"}"/><path d="M${x} ${y + 32} q-8 40 6 80" stroke="#8a6b3a" stroke-width="2" fill="none"/></g>`
        ).join("");
        return svg(`
            <defs>
                <linearGradient id="natSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0a10"/><stop offset=".5" stop-color="#a83232"/><stop offset="1" stop-color="#f0b35e"/></linearGradient>
                <radialGradient id="natSun"><stop offset="0" stop-color="#fff4cf"/><stop offset=".55" stop-color="#ffd166" stop-opacity=".5"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#natSky)"/>
            <circle cx="800" cy="470" r="250" fill="url(#natSun)"/>
            <circle cx="800" cy="470" r="110" fill="#fff4cf" opacity=".72"/>
            ${stars(26, "#ffe9c7", 360)}
            ${firework(360, 230, 120, "#ffcc33", -1.2)}
            ${firework(1220, 220, 140, "#ffe9c7", -2.4)}
            <g opacity=".45" fill="#6b2b1f">
                <path d="M0 650 L200 560 L380 650 L560 590 L760 660 L960 580 L1160 660 L1360 590 L1600 670 L1600 760 L0 760 Z"/>
            </g>
            <g opacity=".92" fill="#4a0d12">
                <path d="M0 760 L160 700 L320 760 L320 900 L0 900 Z"/>
                <path d="M360 720 L520 660 L680 720 L680 900 L360 900 Z"/>
                <path d="M700 770 L820 700 L940 770 L940 900 L700 900 Z"/>
                <path d="M960 730 L1120 670 L1280 730 L1280 900 L960 900 Z"/>
                <path d="M1300 770 L1450 700 L1600 770 L1600 900 L1300 900 Z"/>
                <path d="M520 900 L520 760 L560 720 L600 760 L600 900 Z" fill="#5c1218"/>
            </g>
            ${flags}
            ${balloons}
            <g fill="none" stroke="#fff3d6" stroke-width="3" opacity=".75">
                <path d="M620 300 q20 -22 40 0 q20 -22 40 0"/>
                <path d="M860 260 q18 -20 36 0 q18 -20 36 0"/>
                <path d="M1060 340 q16 -18 32 0 q16 -18 32 0"/>
            </g>
            <g fill="#ffcc33" opacity=".65">
                <circle cx="300" cy="420" r="5"/><circle cx="356" cy="380" r="4"/><circle cx="1240" cy="430" r="5"/><circle cx="1300" cy="470" r="4"/>
            </g>
        `);
    }

    function sceneHalloween() {
        const bats = [[420, 260, 1], [560, 200, -1], [1120, 230, 1], [1260, 320, -1], [760, 170, 1]].map(([x, y, dir], i) => `
            <g class="fest-float" transform="translate(${x} ${y}) scale(${dir} 1)" style="animation-delay:${(-i * 0.7).toFixed(2)}s">
                <path d="M0 0 q14 -18 28 0 q14 -18 28 0 q-12 4 -16 12 q-8 -6 -12 2 q-4 -8 -12 -2 q-4 -8 -16 -12 Z" fill="#0b0712"/>
            </g>`).join("");
        const pumpkins = [[300, 760, 56], [430, 800, 38], [1260, 790, 46], [1400, 750, 34]].map(([x, y, r], i) => `
            <g class="fest-float" style="animation-delay:${(-i * 0.4).toFixed(2)}s">
                <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="#e86a17"/>
                <ellipse cx="${x}" cy="${y}" rx="${r * 0.6}" ry="${r * 0.72}" fill="#ff8a3d" opacity=".55"/>
                <rect x="${x - 4}" y="${y - r * 0.9}" width="8" height="${r * 0.22}" fill="#4a6b2a"/>
                <path d="M${x - r * 0.44} ${y - r * 0.1} l${r * 0.2} ${r * 0.16} l${-r * 0.2} ${r * 0.12} Z" fill="#2a1408"/>
                <path d="M${x + r * 0.44} ${y - r * 0.1} l${-r * 0.2} ${r * 0.16} l${r * 0.2} ${r * 0.12} Z" fill="#2a1408"/>
                <path d="M${x - r * 0.26} ${y + r * 0.3} q${r * 0.26} ${r * 0.22} ${r * 0.52} 0" stroke="#2a1408" stroke-width="4" fill="none"/>
            </g>`).join("");
        return svg(`
            <defs>
                <linearGradient id="halSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0614"/><stop offset=".55" stop-color="#29123c"/><stop offset="1" stop-color="#4a1f4a"/></linearGradient>
                <radialGradient id="halMoon"><stop offset="0" stop-color="#f3e8ff" stop-opacity=".9"/><stop offset=".6" stop-color="#c4a7ff" stop-opacity=".35"/><stop offset="1" stop-color="#c4a7ff" stop-opacity="0"/></radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#halSky)"/>
            ${stars(60, "#e9d5ff", 620)}
            <circle cx="1180" cy="200" r="190" fill="url(#halMoon)"/>
            <circle cx="1180" cy="200" r="88" fill="#efe6ff" opacity=".85"/>
            ${bats}
            <g opacity=".95" fill="#120a1c">
                <path d="M620 900 L620 560 L700 480 L780 560 L780 900 Z"/>
                <path d="M660 480 L700 420 L740 480 Z"/>
                <path d="M560 900 L560 640 L620 580 L620 900 Z"/>
                <path d="M780 900 L780 620 L840 560 L840 900 Z"/>
                <path d="M600 560 L700 500 L800 560 Z"/>
                <path d="M700 420 L700 380 L714 420 Z"/>
            </g>
            <g fill="#ffb703" opacity=".8">
                <rect x="646" y="600" width="22" height="30" rx="4"/>
                <rect x="716" y="600" width="22" height="30" rx="4"/>
                <rect x="584" y="676" width="18" height="26" rx="3"/>
                <rect x="800" y="666" width="18" height="26" rx="3"/>
            </g>
            <g stroke="#2a1830" stroke-width="10" fill="none" opacity=".9">
                <path d="M980 900 L980 620 M980 700 L900 600 M980 660 L1070 570 M980 760 L1070 700"/>
            </g>
            <g fill="#0f0818" opacity=".92">
                <path d="M0 800 L160 760 L320 800 L320 900 L0 900 Z"/>
                <path d="M1320 820 L1460 780 L1600 820 L1600 900 L1320 900 Z"/>
                <rect x="60" y="760" width="10" height="90"/><rect x="180" y="740" width="10" height="110"/><rect x="260" y="770" width="10" height="80"/>
            </g>
            ${pumpkins}
        `);
    }

    function sceneChristmas() {
        const pines = [[220, 760, 90], [330, 800, 62], [1220, 790, 74], [1380, 760, 96], [1480, 810, 56]].map(([x, y, s], i) => `
            <g class="fest-float" style="animation-delay:${(-i * 0.45).toFixed(2)}s">
                <rect x="${x - 6}" y="${y - s * 0.2}" width="12" height="${s * 0.9}" fill="#3a2418"/>
                <path d="M${x} ${y - s * 2.1} L${x - s * 0.62} ${y - s * 0.9} L${x + s * 0.62} ${y - s * 0.9} Z" fill="#1c5a44"/>
                <path d="M${x} ${y - s * 1.7} L${x - s * 0.72} ${y - s * 0.55} L${x + s * 0.72} ${y - s * 0.55} Z" fill="#157347"/>
                <path d="M${x} ${y - s * 1.3} L${x - s * 0.82} ${y - s * 0.15} L${x + s * 0.82} ${y - s * 0.15} Z" fill="#1c5a44"/>
                <circle cx="${x - s * 0.24}" cy="${y - s * 1.15}" r="3.4" fill="#ff5a5f"/>
                <circle cx="${x + s * 0.3}" cy="${y - s * 0.82}" r="3.4" fill="#ffd166"/>
                <circle cx="${x}" cy="${y - s * 1.65}" r="3.4" fill="#a8ecff"/>
            </g>`).join("");
        const houses = [[560, 780, 90], [680, 800, 70], [920, 780, 84], [1040, 800, 64]].map(([x, y, s], i) => `
            <g style="animation-delay:${(-i * 0.5).toFixed(2)}s">
                <rect x="${x - s * 0.55}" y="${y - s * 0.55}" width="${s * 1.1}" height="${s * 0.75}" fill="#2b1b24"/>
                <path d="M${x - s * 0.7} ${y - s * 0.52} L${x} ${y - s * 1.05} L${x + s * 0.7} ${y - s * 0.52} Z" fill="#4a2230"/>
                <rect x="${x - s * 0.3}" y="${y - s * 0.24}" width="${s * 0.24}" height="${s * 0.24}" fill="#ffd166" opacity=".85"/>
                <rect x="${x + s * 0.08}" y="${y - s * 0.24}" width="${s * 0.24}" height="${s * 0.24}" fill="#ffd166" opacity=".55"/>
            </g>`).join("");
        return svg(`
            <defs>
                <linearGradient id="xmasSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04101e"/><stop offset=".5" stop-color="#0c2c42"/><stop offset="1" stop-color="#1c5560"/></linearGradient>
                <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ee2b8" stop-opacity="0"/><stop offset=".5" stop-color="#7ee2b8" stop-opacity=".5"/><stop offset="1" stop-color="#9a8cff" stop-opacity="0"/></linearGradient>
                <filter id="auroraBlur"><feGaussianBlur stdDeviation="18"/></filter>
                <linearGradient id="snowHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff3ff"/><stop offset="1" stop-color="#8fb6cf"/></linearGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#xmasSky)"/>
            ${stars(90, "#ffffff", 520)}
            <circle cx="1280" cy="180" r="140" fill="#7ee2b8" opacity=".12"/>
            <circle cx="1280" cy="180" r="62" fill="#f3fbff" opacity=".72"/>
            <g filter="url(#auroraBlur)" opacity=".5">
                <path d="M120 120 C 420 40, 640 220, 980 120 C 1180 60, 1360 160, 1520 90" stroke="url(#aurora)" stroke-width="70" fill="none"/>
                <path d="M60 240 C 360 150, 700 300, 1040 200 C 1260 136, 1420 240, 1580 170" stroke="url(#aurora)" stroke-width="46" fill="none" opacity=".6"/>
            </g>
            <path d="M0 700 C 220 650, 380 700, 560 680 C 760 658, 900 706, 1080 690 C 1280 672, 1440 706, 1600 680 L1600 900 L0 900 Z" fill="url(#snowHill)" opacity=".42"/>
            <path d="M0 790 C 260 740, 460 800, 700 770 C 940 740, 1180 800, 1600 760 L1600 900 L0 900 Z" fill="url(#snowHill)" opacity=".62"/>
            ${pines}
            ${houses}
            <g transform="translate(760 300)" fill="#0d1a24" opacity=".9" class="fest-drift">
                <path d="M0 24 q26 -18 58 -8 q-6 14 -24 18 q-18 4 -34 -10 Z"/>
                <path d="M58 20 l-12 24 l20 -2 Z"/>
                <path d="M70 30 q34 -6 56 -26 q-6 18 -20 28 q-20 14 -36 8 Z"/>
                <path d="M126 4 l-10 16 l16 -2 Z"/>
                <path d="M6 54 q10 4 20 0 M28 58 q10 4 20 0"/>
                <path d="M118 46 q10 4 20 0 M140 50 q10 4 20 0"/>
            </g>
            <g fill="#ffd166" opacity=".7">
                <circle cx="250" cy="640" r="3"/><circle cx="320" cy="610" r="2.4"/><circle cx="1370" cy="640" r="3"/><circle cx="1440" cy="610" r="2.4"/>
            </g>
        `);
    }

    function addDays(date, amount) {
        const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        d.setDate(d.getDate() + amount);
        return d;
    }

    function lunarParts(date) {
        if (!lunarFormatter) return null;
        const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
        if (LUNAR_CACHE.has(key)) return LUNAR_CACHE.get(key);
        let result = null;
        try {
            const parts = lunarFormatter.formatToParts(date);
            const month = parts.find(p => p.type === "month");
            const day = parts.find(p => p.type === "day");
            const m = month ? parseInt(month.value, 10) : NaN;
            const d = day ? parseInt(day.value, 10) : NaN;
            if (!isNaN(m) && !isNaN(d)) result = { month: m, day: d };
        } catch (e) {
            result = null;
        }
        LUNAR_CACHE.set(key, result);
        return result;
    }

    function matches(festival, today) {
        for (let offset = -festival.before; offset <= festival.after; offset++) {
            const day = addDays(today, offset);
            if (festival.solar) {
                if (day.getMonth() + 1 === festival.solar[0] && day.getDate() === festival.solar[1]) return true;
            } else if (festival.lunar) {
                const parts = lunarParts(day);
                if (parts && parts.month === festival.lunar[0] && parts.day === festival.lunar[1]) return true;
            }
        }
        return false;
    }

    function detect() {
        const params = new URLSearchParams(window.location.search);
        const preview = params.get("festival");
        if (preview === "off") return null;
        if (preview && preview !== "auto") {
            return FESTIVALS.find(f => f.id === preview) || null;
        }
        const today = new Date();
        for (let i = 0; i < FESTIVALS.length; i++) {
            if (matches(FESTIVALS[i], today)) return FESTIVALS[i];
        }
        return null;
    }

    function getLang() {
        return localStorage.getItem("fuey-lang") || "en";
    }

    function textFor(id, lang) {
        const pack = TEXT[id] || {};
        return pack[lang] || (lang === "lzh" ? pack["zh-Hant"] : null) || (lang === "zh-Hant" ? pack.zh : null) || pack.en;
    }

    function localeFor(lang) {
        if (lang === "lzh") return "zh-Hant";
        if (lang === "zh") return "zh-CN";
        return lang;
    }

    function dateLabel(lang) {
        try {
            return new Intl.DateTimeFormat(localeFor(lang), { year: "numeric", month: "long", day: "numeric" }).format(new Date());
        } catch (e) {
            return new Date().toLocaleDateString();
        }
    }

    function spawnParticles(container, id) {
        const plan = PARTICLES[id] || [];
        plan.forEach(group => {
            for (let i = 0; i < group.count; i++) {
                const el = document.createElement("span");
                el.className = `festival-particle particle-${group.cls}`;
                el.style.setProperty("--x", `${rnd(0, 100).toFixed(2)}%`);
                el.style.setProperty("--dx", `${rnd(-140, 140).toFixed(0)}px`);
                el.style.setProperty("--dur", `${rnd(7, 20).toFixed(1)}s`);
                el.style.setProperty("--delay", `${(-Math.random() * 20).toFixed(1)}s`);
                el.style.setProperty("--o", rnd(0.35, 0.9).toFixed(2));
                if (group.max > 0) el.style.setProperty("--s", `${rnd(group.min, group.max).toFixed(1)}px`);
                const color = group.colors[Math.floor(Math.random() * group.colors.length)];
                el.style.setProperty("--c", color);
                if (group.cls === "star") {
                    el.style.top = `${rnd(2, 72).toFixed(1)}%`;
                    el.style.left = `${rnd(0, 100).toFixed(2)}%`;
                }
                container.appendChild(el);
            }
        });
    }

    function buildCard(festival) {
        const card = document.createElement("aside");
        card.className = "festival-card";
        card.setAttribute("role", "status");
        card.setAttribute("aria-live", "polite");
        card.innerHTML = `
            <button type="button" class="festival-card-close" aria-label="Close">×</button>
            <div class="festival-card-kicker"></div>
            <div class="festival-card-title"></div>
            <div class="festival-card-text"></div>
            <div class="festival-card-mark"></div>
        `;
        const kicker = card.querySelector(".festival-card-kicker");
        const title = card.querySelector(".festival-card-title");
        const text = card.querySelector(".festival-card-text");
        const mark = card.querySelector(".festival-card-mark");
        const close = card.querySelector(".festival-card-close");

        function update() {
            const lang = getLang();
            const pack = textFor(festival.id, lang) || ["", ""];
            kicker.textContent = dateLabel(lang);
            title.textContent = pack[0];
            text.textContent = pack[1];
            mark.textContent = MARK[lang] || MARK.en;
        }

        update();
        document.addEventListener("fuey-settings-changed", update);

        const dismissKey = `fuey-festival-card-${festival.id}-${new Date().toISOString().slice(0, 10)}`;
        let dismissed = false;
        try { dismissed = sessionStorage.getItem(dismissKey) === "1"; } catch (e) {}
        if (dismissed) card.style.display = "none";
        close.addEventListener("click", () => {
            try { sessionStorage.setItem(dismissKey, "1"); } catch (e) {}
            card.remove();
        });

        return card;
    }

    function activate(festival) {
        document.body.classList.add("festival-active", `festival-${festival.id}`);

        const layer = document.createElement("div");
        layer.className = "festival-layer";
        layer.setAttribute("aria-hidden", "true");
        const paint = document.createElement("div");
        paint.className = "festival-paint";
        paint.innerHTML = SCENES[festival.id] ? SCENES[festival.id]() : "";
        const particles = document.createElement("div");
        particles.className = "festival-particles";
        layer.appendChild(paint);
        layer.appendChild(particles);
        document.body.appendChild(layer);
        spawnParticles(particles, festival.id);

        const card = buildCard(festival);
        document.body.appendChild(card);
    }

    function boot() {
        const festival = detect();
        if (!festival) return;
        activate(festival);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})();
