// TypePaws Kawaii Cartoon Mascot Studio Engine
// Menghasilkan karakter hewan chibi kawaii bergaya stiker pastel dengan warna & aksesoris yang bisa dikustomisasi

(function (global) {
    const STROKE = '#4A2E2B';

    const MASCOT_ANIMALS = [
        { id: 'cat', nameId: 'Kucing', nameEn: 'Cat', defaultName: 'Mochi', defaultColor: '#FFB870', emoji: '🐱' },
        { id: 'dog', nameId: 'Anjing', nameEn: 'Puppy', defaultName: 'Pudding', defaultColor: '#F3C68F', emoji: '🐶' },
        { id: 'bear', nameId: 'Beruang', nameEn: 'Bear', defaultName: 'Bubu', defaultColor: '#C58B5B', emoji: '🐻' },
        { id: 'bunny', nameId: 'Kelinci', nameEn: 'Bunny', defaultName: 'Boba', defaultColor: '#FFF7F2', emoji: '🐰' },
        { id: 'panda', nameId: 'Panda', nameEn: 'Panda', defaultName: 'Oreo', defaultColor: '#FFFDF9', emoji: '🐼' },
        { id: 'duck', nameId: 'Bebek', nameEn: 'Duckling', defaultName: 'Cici', defaultColor: '#FFE066', emoji: '🐥' },
        { id: 'penguin', nameId: 'Penguin', nameEn: 'Penguin', defaultName: 'Pingu', defaultColor: '#525266', emoji: '🐧' },
        { id: 'fox', nameId: 'Rubah', nameEn: 'Fox', defaultName: 'Kiko', defaultColor: '#FF944D', emoji: '🦊' },
        { id: 'frog', nameId: 'Katak', nameEn: 'Frog', defaultName: 'Kero', defaultColor: '#A3D977', emoji: '🐸' },
        { id: 'sheep', nameId: 'Domba', nameEn: 'Sheep', defaultName: 'Fluffy', defaultColor: '#FFF9F0', emoji: '🐑' },
        { id: 'cow', nameId: 'Sapi', nameEn: 'Cow', defaultName: 'Milky', defaultColor: '#FFF7EE', emoji: '🐮' },
        { id: 'deer', nameId: 'Rusa', nameEn: 'Deer', defaultName: 'Bambi', defaultColor: '#D49A6A', emoji: '🦌' }
    ];

    const MASCOT_COLORS = [
        { id: 'peach', hex: '#FFB870', nameId: 'Oranye Persik', nameEn: 'Peach Orange' },
        { id: 'tabby', hex: '#B8B5C0', nameId: 'Abu Tabby', nameEn: 'Tabby Gray' },
        { id: 'honey', hex: '#C58B5B', nameId: 'Cokelat Madu', nameEn: 'Honey Brown' },
        { id: 'cream', hex: '#FFF7F2', nameId: 'Putih Susu', nameEn: 'Milk Cream' },
        { id: 'butter', hex: '#FFE066', nameId: 'Kuning Mentega', nameEn: 'Butter Yellow' },
        { id: 'strawberry', hex: '#FFB3C6', nameId: 'Pink Stroberi', nameEn: 'Strawberry Pink' },
        { id: 'sky', hex: '#93C5FD', nameId: 'Biru Langit', nameEn: 'Sky Blue' },
        { id: 'matcha', hex: '#A3D977', nameId: 'Hijau Matcha', nameEn: 'Matcha Green' },
        { id: 'lavender', hex: '#D4B8FF', nameId: 'Ungu Lavender', nameEn: 'Lavender' },
        { id: 'caramel', hex: '#F3C68F', nameId: 'Krem Karamel', nameEn: 'Caramel Cream' },
        { id: 'charcoal', hex: '#525266', nameId: 'Abu Gelap', nameEn: 'Charcoal' },
        { id: 'mint', hex: '#8CE5CE', nameId: 'Mint Segar', nameEn: 'Fresh Mint' }
    ];

    const MASCOT_HATS = [
        { id: 'none', nameId: 'Tanpa', nameEn: 'None', icon: '🚫' },
        { id: 'bow', nameId: 'Pita Pink', nameEn: 'Pink Bow', icon: '🎀' },
        { id: 'crown', nameId: 'Mahkota', nameEn: 'Crown', icon: '👑' },
        { id: 'beanie', nameId: 'Kupluk', nameEn: 'Beanie', icon: '🧶' },
        { id: 'flower', nameId: 'Bunga Daisy', nameEn: 'Daisy', icon: '🌼' },
        { id: 'star', nameId: 'Bintang', nameEn: 'Star Clip', icon: '⭐' },
        { id: 'party', nameId: 'Topi Pesta', nameEn: 'Party Hat', icon: '🥳' },
        { id: 'headphones', nameId: 'Headphone', nameEn: 'Headphones', icon: '🎧' }
    ];

    const MASCOT_FACES = [
        { id: 'none', nameId: 'Polos', nameEn: 'None', icon: '✨' },
        { id: 'glasses', nameId: 'Kacamata', nameEn: 'Glasses', icon: '👓' },
        { id: 'heartglasses', nameId: 'Kacamata Hati', nameEn: 'Heart Specs', icon: '😍' },
        { id: 'bandaid', nameId: 'Plester Lucu', nameEn: 'Band-aid', icon: '🩹' },
        { id: 'sparkles', nameId: 'Kilau Pipi', nameEn: 'Sparkles', icon: '🌟' }
    ];

    const MASCOT_EXTRAS = [
        { id: 'none', nameId: 'Tanpa', nameEn: 'None', icon: '🚫' },
        { id: 'neckbow', nameId: 'Pita Leher', nameEn: 'Neck Bow', icon: '🎀' },
        { id: 'heart', nameId: 'Peluk Hati', nameEn: 'Hug Heart', icon: '💖' },
        { id: 'carrot', nameId: 'Wortel', nameEn: 'Carrot', icon: '🥕' },
        { id: 'bamboo', nameId: 'Bambu', nameEn: 'Bamboo', icon: '🎋' },
        { id: 'scarf', nameId: 'Syal Hangat', nameEn: 'Cozy Scarf', icon: '🧣' },
        { id: 'floatinghearts', nameId: 'Hati Melayang', nameEn: 'Floating Hearts', icon: '💕' }
    ];

    const DEFAULT_MASCOT_CONFIG = {
        animal: 'cat',
        color: '#FFB870',
        hat: 'none',
        face: 'none',
        extra: 'floatinghearts'
    };

    // Helper warna HEX
    function hexToRgb(hex) {
        let clean = (hex || '#FFB870').replace('#', '').trim();
        if (clean.length === 3) {
            clean = clean.split('').map(c => c + c).join('');
        }
        if (!/^[0-9a-fA-F]{6}$/.test(clean)) clean = 'FFB870';
        const num = parseInt(clean, 16);
        return {
            r: (num >> 16) & 255,
            g: (num >> 8) & 255,
            b: num & 255
        };
    }

    function rgbToHex(r, g, b) {
        const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
        return '#' + [clamp(r), clamp(g), clamp(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    }

    function mixColor(hex1, hex2, ratio) {
        const c1 = hexToRgb(hex1);
        const c2 = hexToRgb(hex2);
        return rgbToHex(
            c1.r + (c2.r - c1.r) * ratio,
            c1.g + (c2.g - c1.g) * ratio,
            c1.b + (c2.b - c1.b) * ratio
        );
    }

    function normalizeConfig(cfg) {
        if (!cfg || typeof cfg !== 'object') return { ...DEFAULT_MASCOT_CONFIG };
        return {
            animal: MASCOT_ANIMALS.some(a => a.id === cfg.animal) ? cfg.animal : DEFAULT_MASCOT_CONFIG.animal,
            color: (typeof cfg.color === 'string' && /^#[0-9a-fA-F]{3,6}$/.test(cfg.color)) ? cfg.color : DEFAULT_MASCOT_CONFIG.color,
            hat: MASCOT_HATS.some(h => h.id === cfg.hat) ? cfg.hat : 'none',
            face: MASCOT_FACES.some(f => f.id === cfg.face) ? cfg.face : 'none',
            extra: MASCOT_EXTRAS.some(e => e.id === cfg.extra) ? cfg.extra : 'none'
        };
    }

    // Encode/Decode ringkas untuk dikirim lewat Balapan Online (misal: "kawaii:cat|#FFB870|bow|none|heart")
    function encodeMascotString(cfg) {
        const c = normalizeConfig(cfg);
        return `kawaii:${c.animal}|${c.color}|${c.hat}|${c.face}|${c.extra}`;
    }

    function decodeMascotString(str) {
        if (typeof str === 'string' && str.startsWith('kawaii:')) {
            const parts = str.slice(7).split('|');
            return normalizeConfig({
                animal: parts[0],
                color: parts[1],
                hat: parts[2],
                face: parts[3],
                extra: parts[4]
            });
        }
        return null;
    }

    function getAnimalMeta(animalId) {
        return MASCOT_ANIMALS.find(a => a.id === animalId) || MASCOT_ANIMALS[0];
    }

    // Render SVG Kartun Kawaii Chibi
    function renderMascotSVG(config, options = {}) {
        const c = normalizeConfig(config);
        const expression = options.expression || 'normal'; // 'normal', 'happy', 'excited', 'oops', 'sleepy'
        const sizeClass = options.className || 'w-full h-full';

        const base = c.color;
        const light = mixColor(base, '#FFFDF9', 0.62);
        const dark = mixColor(base, '#4A2E2B', 0.28);
        const deeper = mixColor(base, '#3A211E', 0.48);
        const innerEar = '#FFD0DC';
        const blush = '#FF94B2';
        const sw = '3.2';

        // 1. Ekor / Bagian Belakang
        let tailSvg = '';
        if (c.animal === 'cat') {
            tailSvg = `
                <path d="M94 106 C112 104, 118 86, 108 78 C102 74, 98 82, 102 88 C105 93, 101 99, 92 99"
                    fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
            `;
        } else if (c.animal === 'dog') {
            tailSvg = `
                <path d="M93 103 C106 98, 113 88, 108 82 C104 78, 98 86, 92 95"
                    fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
            `;
        } else if (c.animal === 'fox') {
            tailSvg = `
                <path d="M92 108 C114 110, 124 90, 114 78 C106 72, 96 86, 91 98 Z"
                    fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                <path d="M114 78 C119 83, 117 91, 110 92 C107 87, 109 80, 114 78 Z"
                    fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.2" stroke-linejoin="round"/>
            `;
        } else if (c.animal === 'bunny' || c.animal === 'deer' || c.animal === 'bear' || c.animal === 'sheep') {
            tailSvg = `
                <circle cx="98" cy="104" r="8" fill="${c.animal === 'bunny' || c.animal === 'sheep' ? '#FFFDF9' : light}" stroke="${STROKE}" stroke-width="${sw}"/>
            `;
        }

        // 2. Telinga / Tanduk Belakang
        let earsSvg = '';
        switch (c.animal) {
            case 'cat':
                earsSvg = `
                    <path d="M38 56 L30 24 Q30 19 36 22 L58 38 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M39 50 L35 31 L50 40 Z" fill="${innerEar}"/>
                    <path d="M102 56 L110 24 Q110 19 104 22 L82 38 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M101 50 L105 31 L90 40 Z" fill="${innerEar}"/>
                `;
                break;
            case 'dog':
                earsSvg = `
                    <path d="M38 46 C22 46, 15 68, 22 82 C27 90, 38 82, 41 68 Z" fill="${dark}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M102 46 C118 46, 125 68, 118 82 C113 90, 102 82, 99 68 Z" fill="${dark}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                `;
                break;
            case 'bear':
                earsSvg = `
                    <circle cx="38" cy="36" r="14" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="38" cy="36" r="7" fill="${innerEar}"/>
                    <circle cx="102" cy="36" r="14" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="102" cy="36" r="7" fill="${innerEar}"/>
                `;
                break;
            case 'panda':
                earsSvg = `
                    <circle cx="38" cy="36" r="14" fill="#3B3538" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="102" cy="36" r="14" fill="#3B3538" stroke="${STROKE}" stroke-width="${sw}"/>
                `;
                break;
            case 'bunny':
                earsSvg = `
                    <ellipse cx="48" cy="24" rx="11" ry="23" transform="rotate(-12 48 24)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="48" cy="25" rx="5.5" ry="15" transform="rotate(-12 48 25)" fill="${innerEar}"/>
                    <ellipse cx="92" cy="24" rx="11" ry="23" transform="rotate(12 92 24)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="92" cy="25" rx="5.5" ry="15" transform="rotate(12 92 25)" fill="${innerEar}"/>
                `;
                break;
            case 'fox':
                earsSvg = `
                    <path d="M38 56 L26 20 Q27 16 33 19 L59 38 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M29 24 L35 21 L39 30 L31 32 Z" fill="${deeper}"/>
                    <path d="M40 50 L36 33 L51 41 Z" fill="#FFFDF9"/>
                    <path d="M102 56 L114 20 Q113 16 107 19 L81 38 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M111 24 L105 21 L101 30 L109 32 Z" fill="${deeper}"/>
                    <path d="M100 50 L104 33 L89 41 Z" fill="#FFFDF9"/>
                `;
                break;
            case 'duck':
                earsSvg = `
                    <path d="M67 32 C62 20, 72 17, 72 28 C76 19, 84 24, 76 33" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
                `;
                break;
            case 'frog':
                earsSvg = `
                    <circle cx="48" cy="36" r="14" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="92" cy="36" r="14" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                `;
                break;
            case 'sheep':
                earsSvg = `
                    <ellipse cx="28" cy="60" rx="12" ry="7" transform="rotate(-18 28 60)" fill="${innerEar}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="112" cy="60" rx="12" ry="7" transform="rotate(18 112 60)" fill="${innerEar}" stroke="${STROKE}" stroke-width="${sw}"/>
                `;
                break;
            case 'cow':
                earsSvg = `
                    <path d="M47 34 Q42 21 50 22 Q56 23 55 34 Z" fill="#F3D6B1" stroke="${STROKE}" stroke-width="2.8" stroke-linejoin="round"/>
                    <path d="M93 34 Q98 21 90 22 Q84 23 85 34 Z" fill="#F3D6B1" stroke="${STROKE}" stroke-width="2.8" stroke-linejoin="round"/>
                    <ellipse cx="29" cy="48" rx="12" ry="7" transform="rotate(-22 29 48)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="29" cy="49" rx="6" ry="3.5" transform="rotate(-22 29 49)" fill="${innerEar}"/>
                    <ellipse cx="111" cy="48" rx="12" ry="7" transform="rotate(22 111 48)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="111" cy="49" rx="6" ry="3.5" transform="rotate(22 111 49)" fill="${innerEar}"/>
                `;
                break;
            case 'deer':
                earsSvg = `
                    <path d="M52 34 L48 20 M49 26 L43 23" stroke="#8C5A3C" stroke-width="3.2" stroke-linecap="round"/>
                    <path d="M88 34 L92 20 M91 26 L97 23" stroke="#8C5A3C" stroke-width="3.2" stroke-linecap="round"/>
                    <ellipse cx="32" cy="44" rx="14" ry="8" transform="rotate(-32 32 44)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="32" cy="44" rx="8" ry="4" transform="rotate(-32 32 44)" fill="${innerEar}"/>
                    <ellipse cx="108" cy="44" rx="14" ry="8" transform="rotate(32 108 44)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="108" cy="44" rx="8" ry="4" transform="rotate(32 108 44)" fill="${innerEar}"/>
                `;
                break;
            default:
                earsSvg = '';
        }

        // 3. Badan Chibi Montok + Kaki + Tangan
        const bodyFill = c.animal === 'panda' ? '#FFFDF9' : base;
        const bellyFill = (c.animal === 'penguin' || c.animal === 'fox' || c.animal === 'cat') ? '#FFFDF9' : light;
        const limbFill = c.animal === 'panda' ? '#3B3538' : (c.animal === 'duck' || c.animal === 'penguin' ? '#FFA94D' : base);
        const armFill = c.animal === 'panda' ? '#3B3538' : base;

        let bodySvg = `
            <!-- Badan -->
            <ellipse cx="70" cy="100" rx="26" ry="21" fill="${bodyFill}" stroke="${STROKE}" stroke-width="${sw}"/>
            <!-- Perut lembut -->
            <ellipse cx="70" cy="103" rx="16" ry="13" fill="${bellyFill}"/>
        `;

        if (c.animal === 'panda') {
            bodySvg += `
                <path d="M46 92 Q70 100 94 92 Q95 84 70 84 Q45 84 46 92 Z" fill="#3B3538"/>
            `;
        }
        if (c.animal === 'cow') {
            bodySvg += `
                <ellipse cx="83" cy="98" rx="7" ry="6" fill="#8C5A3C" opacity="0.85"/>
                <ellipse cx="55" cy="105" rx="6" ry="5" fill="#8C5A3C" opacity="0.85"/>
            `;
        }

        // Kaki & Lengan kecil
        if (c.animal === 'duck' || c.animal === 'penguin') {
            bodySvg += `
                <!-- Sayap samping -->
                <ellipse cx="44" cy="98" rx="7" ry="12" transform="rotate(18 44 98)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                <ellipse cx="96" cy="98" rx="7" ry="12" transform="rotate(-18 96 98)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                <!-- Kaki bebek/penguin -->
                <ellipse cx="58" cy="120" rx="8" ry="4.5" fill="#FFA94D" stroke="${STROKE}" stroke-width="2.8"/>
                <ellipse cx="82" cy="120" rx="8" ry="4.5" fill="#FFA94D" stroke="${STROKE}" stroke-width="2.8"/>
            `;
        } else {
            bodySvg += `
                <!-- Kaki duduk lucu -->
                <ellipse cx="54" cy="117" rx="9.5" ry="6.5" fill="${limbFill}" stroke="${STROKE}" stroke-width="${sw}"/>
                <ellipse cx="54" cy="117" rx="4.5" ry="3" fill="${c.animal === 'panda' ? '#6D6568' : innerEar}" opacity="0.8"/>
                <ellipse cx="86" cy="117" rx="9.5" ry="6.5" fill="${limbFill}" stroke="${STROKE}" stroke-width="${sw}"/>
                <ellipse cx="86" cy="117" rx="4.5" ry="3" fill="${c.animal === 'panda' ? '#6D6568' : innerEar}" opacity="0.8"/>
                <!-- Tangan mungil -->
                <ellipse cx="49" cy="100" rx="6.5" ry="9" transform="rotate(20 49 100)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>
                <ellipse cx="91" cy="100" rx="6.5" ry="9" transform="rotate(-20 91 100)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>
            `;
        }

        // 4. Kepala Chibi Bulat
        let headSvg = `
            <ellipse cx="70" cy="64" rx="38" ry="32" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
        `;

        // Pola khas kepala masing-masing hewan
        if (c.animal === 'cat') {
            headSvg += `
                <!-- Garis tabby dahi & pipi -->
                <path d="M64 34 L65 44 M70 33 L70 46 M76 34 L75 44" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>
                <ellipse cx="70" cy="76" rx="22" ry="14" fill="#FFFDF9" opacity="0.85"/>
                <!-- Kumis kucing halus -->
                <path d="M27 65 L37 67 M26 72 L37 72" stroke="${STROKE}" stroke-width="2" stroke-linecap="round"/>
                <path d="M113 65 L103 67 M114 72 L103 72" stroke="${STROKE}" stroke-width="2" stroke-linecap="round"/>
            `;
        } else if (c.animal === 'panda') {
            headSvg += `
                <ellipse cx="52" cy="64" rx="10" ry="12" transform="rotate(14 52 64)" fill="#3B3538"/>
                <ellipse cx="88" cy="64" rx="10" ry="12" transform="rotate(-14 88 64)" fill="#3B3538"/>
            `;
        } else if (c.animal === 'penguin') {
            headSvg += `
                <path d="M42 64 C42 46, 58 42, 70 52 C82 42, 98 46, 98 64 C98 84, 86 93, 70 93 C54 93, 42 84, 42 64 Z" fill="#FFFDF9"/>
            `;
        } else if (c.animal === 'fox') {
            headSvg += `
                <path d="M35 68 C45 64, 56 72, 70 72 C84 72, 95 64, 105 68 C102 86, 87 95, 70 95 C53 95, 38 86, 35 68 Z" fill="#FFFDF9"/>
            `;
        } else if (c.animal === 'bear' || c.animal === 'dog') {
            headSvg += `
                <ellipse cx="70" cy="75" rx="14" ry="10.5" fill="${light}"/>
            `;
        } else if (c.animal === 'cow') {
            headSvg += `
                <path d="M37 48 C48 42, 56 50, 50 60 C44 65, 34 58, 37 48 Z" fill="#8C5A3C" opacity="0.88"/>
                <ellipse cx="70" cy="77" rx="17" ry="11" fill="#FFD3DC" stroke="${STROKE}" stroke-width="2.4"/>
                <circle cx="64" cy="75" r="2" fill="${STROKE}"/>
                <circle cx="76" cy="75" r="2" fill="${STROKE}"/>
            `;
        } else if (c.animal === 'deer') {
            headSvg += `
                <ellipse cx="70" cy="77" rx="15" ry="10" fill="${light}"/>
                <circle cx="52" cy="46" r="2.5" fill="#FFFDF9" opacity="0.9"/>
                <circle cx="60" cy="42" r="2" fill="#FFFDF9" opacity="0.9"/>
                <circle cx="88" cy="46" r="2.5" fill="#FFFDF9" opacity="0.9"/>
                <circle cx="80" cy="42" r="2" fill="#FFFDF9" opacity="0.9"/>
            `;
        } else if (c.animal === 'sheep') {
            headSvg += `
                <!-- Jambul bulu awan empuk di atas kepala -->
                <g fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.8">
                    <circle cx="46" cy="42" r="10"/>
                    <circle cx="58" cy="36" r="11"/>
                    <circle cx="72" cy="35" r="12"/>
                    <circle cx="85" cy="37" r="11"/>
                    <circle cx="95" cy="43" r="9.5"/>
                </g>
                <path d="M46 42 Q70 50 95 43 Q92 34 70 33 Q48 34 46 42 Z" fill="#FFFDF9"/>
            `;
        } else if (c.animal === 'frog') {
            headSvg += `
                <ellipse cx="70" cy="79" rx="22" ry="11" fill="${light}" opacity="0.85"/>
            `;
        }

        // 5. Pipi Merona (Blush)
        const blushY = c.animal === 'frog' ? 70 : 72;
        const blushSvg = `
            <ellipse cx="44" cy="${blushY}" rx="7.5" ry="4.5" fill="${blush}" opacity="0.65"/>
            <ellipse cx="96" cy="${blushY}" rx="7.5" ry="4.5" fill="${blush}" opacity="0.65"/>
        `;

        // 6. Mata & Mulut (Ekspresi Dinamis!)
        const eyeY = c.animal === 'frog' ? 37 : 63;
        const leftEyeX = c.animal === 'frog' ? 48 : 53;
        const rightEyeX = c.animal === 'frog' ? 92 : 87;
        const eyeFill = c.animal === 'panda' ? '#FFFDF9' : '#3A211E';

        let eyesSvg = '';
        if (expression === 'happy') {
            eyesSvg = `
                <path d="M${leftEyeX - 6} ${eyeY + 2} Q${leftEyeX} ${eyeY - 6} ${leftEyeX + 6} ${eyeY + 2}" fill="none" stroke="${c.animal === 'panda' ? '#FFFDF9' : STROKE}" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M${rightEyeX - 6} ${eyeY + 2} Q${rightEyeX} ${eyeY - 6} ${rightEyeX + 6} ${eyeY + 2}" fill="none" stroke="${c.animal === 'panda' ? '#FFFDF9' : STROKE}" stroke-width="3.2" stroke-linecap="round"/>
            `;
        } else if (expression === 'excited') {
            eyesSvg = `
                <circle cx="${leftEyeX}" cy="${eyeY}" r="6.8" fill="#3A211E"/>
                <circle cx="${leftEyeX - 2}" cy="${eyeY - 2.2}" r="2.6" fill="#FFFFFF"/>
                <circle cx="${leftEyeX + 2.2}" cy="${eyeY + 2}" r="1.3" fill="#FFFFFF"/>
                <circle cx="${rightEyeX}" cy="${eyeY}" r="6.8" fill="#3A211E"/>
                <circle cx="${rightEyeX - 2}" cy="${eyeY - 2.2}" r="2.6" fill="#FFFFFF"/>
                <circle cx="${rightEyeX + 2.2}" cy="${eyeY + 2}" r="1.3" fill="#FFFFFF"/>
                <text x="${leftEyeX - 14}" y="${eyeY - 12}" font-size="10">✨</text>
                <text x="${rightEyeX + 6}" y="${eyeY - 12}" font-size="10">✨</text>
            `;
        } else if (expression === 'oops') {
            eyesSvg = `
                <path d="M${leftEyeX - 5} ${eyeY - 4} L${leftEyeX + 3} ${eyeY} L${leftEyeX - 5} ${eyeY + 4}" fill="none" stroke="${c.animal === 'panda' ? '#FFFDF9' : STROKE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M${rightEyeX + 5} ${eyeY - 4} L${rightEyeX - 3} ${eyeY} L${rightEyeX + 5} ${eyeY + 4}" fill="none" stroke="${c.animal === 'panda' ? '#FFFDF9' : STROKE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <!-- Tetes keringat lucu -->
                <path d="M106 46 Q110 53 106 56 Q102 53 106 46 Z" fill="#7DD3FC" stroke="${STROKE}" stroke-width="1.8"/>
            `;
        } else if (expression === 'sleepy') {
            eyesSvg = `
                <path d="M${leftEyeX - 6} ${eyeY} Q${leftEyeX} ${eyeY + 5} ${leftEyeX + 6} ${eyeY}" fill="none" stroke="${c.animal === 'panda' ? '#FFFDF9' : STROKE}" stroke-width="3" stroke-linecap="round"/>
                <path d="M${rightEyeX - 6} ${eyeY} Q${rightEyeX} ${eyeY + 5} ${rightEyeX + 6} ${eyeY}" fill="none" stroke="${c.animal === 'panda' ? '#FFFDF9' : STROKE}" stroke-width="3" stroke-linecap="round"/>
                <text x="98" y="34" font-family="Fredoka, sans-serif" font-weight="700" font-size="12" fill="${STROKE}">zZz</text>
            `;
        } else {
            // Normal shiny kawaii eyes
            eyesSvg = `
                <circle cx="${leftEyeX}" cy="${eyeY}" r="6.2" fill="#3A211E"/>
                <circle cx="${leftEyeX - 2}" cy="${eyeY - 2}" r="2.3" fill="#FFFFFF"/>
                <circle cx="${leftEyeX + 2}" cy="${eyeY + 2}" r="1.1" fill="#FFFFFF"/>
                <circle cx="${rightEyeX}" cy="${eyeY}" r="6.2" fill="#3A211E"/>
                <circle cx="${rightEyeX - 2}" cy="${eyeY - 2}" r="2.3" fill="#FFFFFF"/>
                <circle cx="${rightEyeX + 2}" cy="${eyeY + 2}" r="1.1" fill="#FFFFFF"/>
            `;
            if (c.animal === 'panda') {
                // Tambah ring lembut agar mata panda tetap berkilau kontras
                eyesSvg = `
                    <circle cx="${leftEyeX}" cy="${eyeY}" r="5.5" fill="#1E1414"/>
                    <circle cx="${leftEyeX - 1.8}" cy="${eyeY - 1.8}" r="2.4" fill="#FFFFFF"/>
                    <circle cx="${leftEyeX + 1.8}" cy="${eyeY + 1.8}" r="1.1" fill="#FFFFFF"/>
                    <circle cx="${rightEyeX}" cy="${eyeY}" r="5.5" fill="#1E1414"/>
                    <circle cx="${rightEyeX - 1.8}" cy="${eyeY - 1.8}" r="2.4" fill="#FFFFFF"/>
                    <circle cx="${rightEyeX + 1.8}" cy="${eyeY + 1.8}" r="1.1" fill="#FFFFFF"/>
                `;
            }
        }

        // Hidung & Mulut
        let mouthSvg = '';
        if (c.animal === 'duck' || c.animal === 'penguin') {
            mouthSvg = `
                <ellipse cx="70" cy="70" rx="8.5" ry="5.2" fill="#FFA94D" stroke="${STROKE}" stroke-width="2.5"/>
                <path d="M64 70 Q70 74 76 70" fill="none" stroke="${STROKE}" stroke-width="1.8" stroke-linecap="round"/>
            `;
        } else if (c.animal === 'frog') {
            mouthSvg = expression === 'oops'
                ? `<circle cx="70" cy="68" r="4" fill="#FF8FA3" stroke="${STROKE}" stroke-width="2.2"/>`
                : `<path d="M56 66 Q70 76 84 66" fill="none" stroke="${STROKE}" stroke-width="2.8" stroke-linecap="round"/>`;
        } else if (c.animal === 'cow') {
            mouthSvg = expression === 'oops'
                ? `<circle cx="70" cy="83" r="3" fill="${STROKE}"/>`
                : `<path d="M64 81 Q70 86 76 81" fill="none" stroke="${STROKE}" stroke-width="2.4" stroke-linecap="round"/>`;
        } else {
            const noseColor = (c.animal === 'bunny' || c.animal === 'sheep') ? '#FF8FA3' : STROKE;
            const noseSvg = `<ellipse cx="70" cy="68" rx="3.8" ry="2.6" fill="${noseColor}"/>`;
            if (expression === 'oops') {
                mouthSvg = `${noseSvg}<circle cx="70" cy="76" r="3.6" fill="#FF8FA3" stroke="${STROKE}" stroke-width="2.2"/>`;
            } else if (expression === 'excited' || c.animal === 'dog') {
                mouthSvg = `
                    ${noseSvg}
                    <path d="M63 72 Q66.5 76 70 72 Q73.5 76 77 72" fill="none" stroke="${STROKE}" stroke-width="2.4" stroke-linecap="round"/>
                    <path d="M67 74 Q70 82 73 74 Z" fill="#FF8FA3" stroke="${STROKE}" stroke-width="1.8"/>
                `;
            } else {
                mouthSvg = `
                    ${noseSvg}
                    <path d="M63 73 Q66.5 77 70 73 Q73.5 77 77 73" fill="none" stroke="${STROKE}" stroke-width="2.4" stroke-linecap="round"/>
                `;
            }
        }

        // 7. Aksesoris Wajah (Kacamata, Plester, Kilau)
        let faceAccSvg = '';
        if (c.face === 'glasses') {
            faceAccSvg = `
                <g stroke="${STROKE}" stroke-width="2.6" fill="rgba(255,255,255,0.28)">
                    <circle cx="${leftEyeX}" cy="${eyeY}" r="11"/>
                    <circle cx="${rightEyeX}" cy="${eyeY}" r="11"/>
                    <path d="M${leftEyeX + 11} ${eyeY} Q70 ${eyeY - 3} ${rightEyeX - 11} ${eyeY}" fill="none"/>
                </g>
            `;
        } else if (c.face === 'heartglasses') {
            faceAccSvg = `
                <g stroke="#E11D48" stroke-width="2.4" fill="rgba(255,130,170,0.35)">
                    <path d="M${leftEyeX} ${eyeY + 9} C${leftEyeX - 12} ${eyeY + 1}, ${leftEyeX - 11} ${eyeY - 10}, ${leftEyeX} ${eyeY - 4} C${leftEyeX + 11} ${eyeY - 10}, ${leftEyeX + 12} ${eyeY + 1}, ${leftEyeX} ${eyeY + 9} Z"/>
                    <path d="M${rightEyeX} ${eyeY + 9} C${rightEyeX - 12} ${eyeY + 1}, ${rightEyeX - 11} ${eyeY - 10}, ${rightEyeX} ${eyeY - 4} C${rightEyeX + 11} ${eyeY - 10}, ${rightEyeX + 12} ${eyeY + 1}, ${rightEyeX} ${eyeY + 9} Z"/>
                    <line x1="${leftEyeX + 9}" y1="${eyeY - 1}" x2="${rightEyeX - 9}" y2="${eyeY - 1}"/>
                </g>
            `;
        } else if (c.face === 'bandaid') {
            faceAccSvg = `
                <g transform="translate(86, 66) rotate(-18)">
                    <rect x="0" y="0" width="16" height="7" rx="3.5" fill="#FDE68A" stroke="${STROKE}" stroke-width="1.8"/>
                    <rect x="5" y="1" width="6" height="5" fill="#FEF3C7"/>
                    <circle cx="3" cy="3.5" r="0.8" fill="${STROKE}"/>
                    <circle cx="13" cy="3.5" r="0.8" fill="${STROKE}"/>
                </g>
            `;
        } else if (c.face === 'sparkles') {
            faceAccSvg = `
                <path d="M39 67 L41 62 L43 67 L48 69 L43 71 L41 76 L39 71 L34 69 Z" fill="#FDE047" stroke="${STROKE}" stroke-width="1.4"/>
                <path d="M99 67 L101 62 L103 67 L108 69 L103 71 L101 76 L99 71 L94 69 Z" fill="#FDE047" stroke="${STROKE}" stroke-width="1.4"/>
            `;
        }

        // 8. Aksesoris Kepala (Topi, Pita, Mahkota, Kupluk, Bunga, dll.)
        let hatSvg = '';
        if (c.hat === 'bow') {
            hatSvg = `
                <g transform="translate(86, 34) rotate(18)">
                    <path d="M0 0 L-13 -8 Q-17 0 -13 8 Z" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                    <path d="M0 0 L13 -8 Q17 0 13 8 Z" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                    <circle cx="0" cy="0" r="4.5" fill="#FFB3C6" stroke="${STROKE}" stroke-width="2.2"/>
                </g>
            `;
        } else if (c.hat === 'crown') {
            hatSvg = `
                <g transform="translate(70, 26)">
                    <path d="M-16 8 L-19 -8 L-7 0 L0 -12 L7 0 L19 -8 L16 8 Z" fill="#FFD166" stroke="${STROKE}" stroke-width="2.6" stroke-linejoin="round"/>
                    <circle cx="-19" cy="-9" r="2.5" fill="#FFF3B0" stroke="${STROKE}" stroke-width="1.5"/>
                    <circle cx="0" cy="-13" r="3" fill="#FF8FAB" stroke="${STROKE}" stroke-width="1.5"/>
                    <circle cx="19" cy="-9" r="2.5" fill="#FFF3B0" stroke="${STROKE}" stroke-width="1.5"/>
                </g>
            `;
        } else if (c.hat === 'beanie') {
            hatSvg = `
                <g>
                    <circle cx="70" cy="14" r="7.5" fill="#FFD6E0" stroke="${STROKE}" stroke-width="2.6"/>
                    <path d="M39 42 C41 20, 99 20, 101 42 Z" fill="#FF9EBB" stroke="${STROKE}" stroke-width="2.8" stroke-linejoin="round"/>
                    <rect x="36" y="37" width="68" height="11" rx="5.5" fill="#FFB3C6" stroke="${STROKE}" stroke-width="2.8"/>
                    <path d="M48 37 L48 48 M59 37 L59 48 M70 37 L70 48 M81 37 L81 48 M92 37 L92 48" stroke="${STROKE}" stroke-width="1.6" opacity="0.45"/>
                    <path d="M70 31 C68 28, 64 29, 66 32 L70 35 L74 32 C76 29, 72 28, 70 31 Z" fill="#FFFDF9"/>
                </g>
            `;
        } else if (c.hat === 'flower') {
            hatSvg = `
                <g transform="translate(70, 32)">
                    <circle cx="0" cy="-9" r="6" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.2"/>
                    <circle cx="8.5" cy="-3" r="6" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.2"/>
                    <circle cx="5.5" cy="7" r="6" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.2"/>
                    <circle cx="-5.5" cy="7" r="6" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.2"/>
                    <circle cx="-8.5" cy="-3" r="6" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.2"/>
                    <circle cx="0" cy="0" r="5.5" fill="#FFD166" stroke="${STROKE}" stroke-width="2.2"/>
                </g>
            `;
        } else if (c.hat === 'star') {
            hatSvg = `
                <g transform="translate(92, 37) rotate(12)">
                    <polygon points="0,-11 3,-3 11,-3 5,2 7,10 0,5 -7,10 -5,2 -11,-3 -3,-3" fill="#FDE047" stroke="${STROKE}" stroke-width="2.2" stroke-linejoin="round"/>
                </g>
            `;
        } else if (c.hat === 'party') {
            hatSvg = `
                <g transform="translate(70, 26)">
                    <path d="M-15 10 L0 -18 L15 10 Z" fill="#C4B5FD" stroke="${STROKE}" stroke-width="2.6" stroke-linejoin="round"/>
                    <path d="M-10 2 L10 2 M-6 -6 L6 -6" stroke="#FDE047" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="0" cy="-19" r="5" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2.2"/>
                </g>
            `;
        } else if (c.hat === 'headphones') {
            hatSvg = `
                <g>
                    <path d="M31 62 C30 22, 110 22, 109 62" fill="none" stroke="#FF7096" stroke-width="6" stroke-linecap="round"/>
                    <path d="M31 62 C30 22, 110 22, 109 62" fill="none" stroke="${STROKE}" stroke-width="2.2" stroke-linecap="round"/>
                    <rect x="23" y="52" width="11" height="22" rx="5.5" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2.6"/>
                    <rect x="106" y="52" width="11" height="22" rx="5.5" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2.6"/>
                </g>
            `;
        }

        // 9. Aksesoris Leher / Pegangan / Efek Lucu
        let extraSvg = '';
        if (c.extra === 'neckbow') {
            extraSvg = `
                <g transform="translate(70, 93)">
                    <path d="M0 0 L-13 -7 Q-16 0 -13 7 Z" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                    <path d="M0 0 L13 -7 Q16 0 13 7 Z" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                    <path d="M-3 3 L-8 13 L-2 10 Z M3 3 L8 13 L2 10 Z" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2" stroke-linejoin="round"/>
                    <circle cx="0" cy="0" r="4.2" fill="#FFB3C6" stroke="${STROKE}" stroke-width="2.2"/>
                </g>
            `;
        } else if (c.extra === 'scarf') {
            extraSvg = `
                <g>
                    <path d="M46 89 Q70 98 94 89 Q96 97 70 103 Q44 97 46 89 Z" fill="#FB7185" stroke="${STROKE}" stroke-width="2.6" stroke-linejoin="round"/>
                    <path d="M77 96 L84 114 L73 115 L70 99 Z" fill="#FB7185" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                    <line x1="74" y1="108" x2="82" y2="107" stroke="#FFFDF9" stroke-width="2.2"/>
                </g>
            `;
        } else if (c.extra === 'heart') {
            extraSvg = `
                <g transform="translate(70, 105)">
                    <path d="M0 13 C-16 2, -18 -11, -7 -13 C-2 -14, 0 -9, 0 -9 C0 -9, 2 -14, 7 -13 C18 -11, 16 2, 0 13 Z" fill="#FF8FAB" stroke="${STROKE}" stroke-width="2.6" stroke-linejoin="round"/>
                    <ellipse cx="-6" cy="-7" rx="3" ry="1.8" transform="rotate(-25 -6 -7)" fill="#FFFFFF" opacity="0.65"/>
                </g>
            `;
        } else if (c.extra === 'carrot') {
            extraSvg = `
                <g transform="translate(72, 105) rotate(-25)">
                    <path d="M-7 -8 Q0 -12 7 -8 L2 13 Q0 16 -2 13 Z" fill="#FB923C" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                    <path d="M0 -10 C-6 -18, -2 -20, 0 -13 C2 -20, 6 -18, 0 -10 Z" fill="#4ADE80" stroke="${STROKE}" stroke-width="2" stroke-linejoin="round"/>
                    <line x1="-4" y1="-2" x2="1" y2="-2" stroke="${STROKE}" stroke-width="1.6" stroke-linecap="round"/>
                    <line x1="-2" y1="4" x2="2" y2="4" stroke="${STROKE}" stroke-width="1.6" stroke-linecap="round"/>
                </g>
            `;
        } else if (c.extra === 'bamboo') {
            extraSvg = `
                <g transform="translate(88, 92) rotate(24)">
                    <rect x="-4" y="-26" width="8" height="52" rx="3" fill="#86EFAC" stroke="${STROKE}" stroke-width="2.4"/>
                    <line x1="-4" y1="-8" x2="4" y2="-8" stroke="${STROKE}" stroke-width="2.2"/>
                    <line x1="-4" y1="10" x2="4" y2="10" stroke="${STROKE}" stroke-width="2.2"/>
                    <path d="M4 -14 Q15 -22 14 -12 Q10 -8 4 -12 Z" fill="#4ADE80" stroke="${STROKE}" stroke-width="2"/>
                </g>
            `;
        } else if (c.extra === 'floatinghearts') {
            extraSvg = `
                <path d="M118 46 C115 41, 108 42, 110 47 L118 54 L126 47 C128 42, 121 41, 118 46 Z" fill="#FF8FAB" stroke="${STROKE}" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M22 86 C20 82, 15 83, 16 87 L22 92 L28 87 C29 83, 24 82, 22 86 Z" fill="#FFB3C6" stroke="${STROKE}" stroke-width="1.6" stroke-linejoin="round"/>
            `;
        }

        return `
            <svg viewBox="0 0 140 136" xmlns="http://www.w3.org/2000/svg" class="${sizeClass} select-none" style="filter: drop-shadow(0 2px 3px rgba(74, 46, 43, 0.14)); overflow: visible;">
                ${tailSvg}
                ${earsSvg}
                ${bodySvg}
                ${headSvg}
                ${blushSvg}
                ${eyesSvg}
                ${mouthSvg}
                ${faceAccSvg}
                ${hatSvg}
                ${extraSvg}
            </svg>
        `.trim();
    }

    // Helper untuk merender baik string "kawaii:..." maupun objek config maupun fallback emoji lama
    function renderAnyMascot(mascotData, options = {}) {
        if (mascotData && typeof mascotData === 'object') {
            return renderMascotSVG(mascotData, options);
        }
        if (typeof mascotData === 'string' && mascotData.startsWith('kawaii:')) {
            return renderMascotSVG(decodeMascotString(mascotData), options);
        }
        // Fallback emoji lama untuk pemain online yang belum update
        return `<span class="inline-flex items-center justify-center leading-none">${mascotData || '🐱'}</span>`;
    }

    global.TypePawsMascot = {
        ANIMALS: MASCOT_ANIMALS,
        COLORS: MASCOT_COLORS,
        HATS: MASCOT_HATS,
        FACES: MASCOT_FACES,
        EXTRAS: MASCOT_EXTRAS,
        DEFAULT_CONFIG: DEFAULT_MASCOT_CONFIG,
        normalizeConfig,
        encodeMascotString,
        decodeMascotString,
        getAnimalMeta,
        renderSVG: renderMascotSVG,
        renderAny: renderAnyMascot
    };
})(window);
