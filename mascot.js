// TypePaws Kawaii Cartoon Mascot Studio Engine v2
// 24 Hewan Kawaii, 38 Aksesoris, 10 Ekspresi, & 8 Gaya Posisi

(function (global) {
    const STROKE = '#4A2E2B';

    const MASCOT_ANIMALS = [
        { id: 'cat', nameId: 'Kucing', nameEn: 'Cat', defaultName: 'Mochi', defaultColor: '#FFB870', emoji: '🐱' },
        { id: 'dog', nameId: 'Anjing', nameEn: 'Puppy', defaultName: 'Pudding', defaultColor: '#F3C68F', emoji: '🐶' },
        { id: 'lion', nameId: 'Singa', nameEn: 'Lion', defaultName: 'Leo', defaultColor: '#FFCA6C', emoji: '🦁' },
        { id: 'tiger', nameId: 'Harimau', nameEn: 'Tiger', defaultName: 'Tora', defaultColor: '#FFA14A', emoji: '🐯' },
        { id: 'bear', nameId: 'Beruang', nameEn: 'Bear', defaultName: 'Bubu', defaultColor: '#C58B5B', emoji: '🐻' },
        { id: 'bunny', nameId: 'Kelinci', nameEn: 'Bunny', defaultName: 'Boba', defaultColor: '#FFF7F2', emoji: '🐰' },
        { id: 'panda', nameId: 'Panda', nameEn: 'Panda', defaultName: 'Oreo', defaultColor: '#FFFDF9', emoji: '🐼' },
        { id: 'duck', nameId: 'Bebek', nameEn: 'Duckling', defaultName: 'Cici', defaultColor: '#FFE066', emoji: '🐥' },
        { id: 'penguin', nameId: 'Penguin', nameEn: 'Penguin', defaultName: 'Pingu', defaultColor: '#525266', emoji: '🐧' },
        { id: 'fox', nameId: 'Rubah', nameEn: 'Fox', defaultName: 'Kiko', defaultColor: '#FF944D', emoji: '🦊' },
        { id: 'frog', nameId: 'Katak', nameEn: 'Frog', defaultName: 'Kero', defaultColor: '#A3D977', emoji: '🐸' },
        { id: 'sheep', nameId: 'Domba', nameEn: 'Sheep', defaultName: 'Fluffy', defaultColor: '#FFF9F0', emoji: '🐑' },
        { id: 'cow', nameId: 'Sapi', nameEn: 'Cow', defaultName: 'Milky', defaultColor: '#FFF7EE', emoji: '🐮' },
        { id: 'deer', nameId: 'Rusa', nameEn: 'Deer', defaultName: 'Bambi', defaultColor: '#D49A6A', emoji: '🦌' },
        { id: 'elephant', nameId: 'Gajah', nameEn: 'Elephant', defaultName: 'Dumbo', defaultColor: '#B8C7E0', emoji: '🐘' },
        { id: 'turtle', nameId: 'Kura-kura', nameEn: 'Turtle', defaultName: 'Toto', defaultColor: '#B7E286', emoji: '🐢' },
        { id: 'hedgehog', nameId: 'Landak', nameEn: 'Hedgehog', defaultName: 'Spike', defaultColor: '#FCE5CD', emoji: '🦔' },
        { id: 'husky', nameId: 'Husky', nameEn: 'Husky', defaultName: 'Snowy', defaultColor: '#9CA3AF', emoji: '🐺' },
        { id: 'koala', nameId: 'Koala', nameEn: 'Koala', defaultName: 'Koko', defaultColor: '#B5BAC4', emoji: '🐨' },
        { id: 'hamster', nameId: 'Hamster', nameEn: 'Hamster', defaultName: 'Hammy', defaultColor: '#FFD18C', emoji: '🐹' },
        { id: 'monkey', nameId: 'Monyet', nameEn: 'Monkey', defaultName: 'Momo', defaultColor: '#B87B4B', emoji: '🐵' },
        { id: 'unicorn', nameId: 'Unicorn', nameEn: 'Unicorn', defaultName: 'Lulu', defaultColor: '#FFF6FB', emoji: '🦄' },
        { id: 'sloth', nameId: 'Kungkang', nameEn: 'Sloth', defaultName: 'Lala', defaultColor: '#C49A76', emoji: '🦥' },
        { id: 'dino', nameId: 'Dino', nameEn: 'Dino', defaultName: 'Rexy', defaultColor: '#9AE6B4', emoji: '🦖' }
    ];

    const MASCOT_HATS = [
        { id: 'none', nameId: 'Tanpa', nameEn: 'None', icon: '🚫' },
        { id: 'bow', nameId: 'Pita Pink', nameEn: 'Pink Bow', icon: '🎀' },
        { id: 'crown', nameId: 'Mahkota', nameEn: 'Crown', icon: '👑' },
        { id: 'beanie', nameId: 'Kupluk', nameEn: 'Beanie', icon: '🧶' },
        { id: 'flower', nameId: 'Bunga Daisy', nameEn: 'Daisy', icon: '🌼' },
        { id: 'star', nameId: 'Jepit Bintang', nameEn: 'Star Clip', icon: '⭐' },
        { id: 'party', nameId: 'Topi Pesta', nameEn: 'Party Hat', icon: '🥳' },
        { id: 'headphones', nameId: 'Headphone', nameEn: 'Headphones', icon: '🎧' },
        { id: 'witch', nameId: 'Topi Sihir', nameEn: 'Witch Hat', icon: '🧙' },
        { id: 'chef', nameId: 'Topi Koki', nameEn: 'Chef Hat', icon: '👨‍🍳' },
        { id: 'halo', nameId: 'Halo Malaikat', nameEn: 'Angel Halo', icon: '😇' },
        { id: 'beret', nameId: 'Topi Baret', nameEn: 'Beret', icon: '🎨' },
        { id: 'sprout', nameId: 'Tunas Daun', nameEn: 'Leaf Sprout', icon: '🌱' },
        { id: 'grad', nameId: 'Topi Wisuda', nameEn: 'Grad Cap', icon: '🎓' }
    ];

    const MASCOT_FACES = [
        { id: 'none', nameId: 'Polos', nameEn: 'None', icon: '✨' },
        { id: 'glasses', nameId: 'Kacamata', nameEn: 'Glasses', icon: '👓' },
        { id: 'heartglasses', nameId: 'Kacamata Hati', nameEn: 'Heart Specs', icon: '😍' },
        { id: 'sunglasses', nameId: 'Kacamata Hitam', nameEn: 'Sunglasses', icon: '🕶️' },
        { id: 'bandaid', nameId: 'Plester Lucu', nameEn: 'Band-aid', icon: '🩹' },
        { id: 'sparkles', nameId: 'Kilau Pipi', nameEn: 'Sparkles', icon: '🌟' },
        { id: 'cheekheart', nameId: 'Hati Pipi', nameEn: 'Cheek Heart', icon: '💗' },
        { id: 'mask', nameId: 'Masker Lucu', nameEn: 'Cute Mask', icon: '😷' },
        { id: 'mustache', nameId: 'Kumis Lucu', nameEn: 'Mustache', icon: '🥸' },
        { id: 'extrablush', nameId: 'Pipi Merona', nameEn: 'Extra Blush', icon: '🌸' }
    ];

    const MASCOT_EXTRAS = [
        { id: 'none', nameId: 'Tanpa', nameEn: 'None', icon: '🚫' },
        { id: 'neckbow', nameId: 'Pita Leher', nameEn: 'Neck Bow', icon: '🎀' },
        { id: 'heart', nameId: 'Peluk Hati', nameEn: 'Hug Heart', icon: '💖' },
        { id: 'carrot', nameId: 'Wortel', nameEn: 'Carrot', icon: '🥕' },
        { id: 'bamboo', nameId: 'Bambu', nameEn: 'Bamboo', icon: '🎋' },
        { id: 'scarf', nameId: 'Syal Hangat', nameEn: 'Cozy Scarf', icon: '🧣' },
        { id: 'floatinghearts', nameId: 'Hati Melayang', nameEn: 'Float Hearts', icon: '💕' },
        { id: 'boba', nameId: 'Minum Boba', nameEn: 'Boba Tea', icon: '🧋' },
        { id: 'donut', nameId: 'Donat Pink', nameEn: 'Pink Donut', icon: '🍩' },
        { id: 'wand', nameId: 'Tongkat Sihir', nameEn: 'Magic Wand', icon: '🪄' },
        { id: 'wings', nameId: 'Sayap Imut', nameEn: 'Angel Wings', icon: '🪽' },
        { id: 'tie', nameId: 'Dasi Keren', nameEn: 'Necktie', icon: '👔' },
        { id: 'book', nameId: 'Buku Mini', nameEn: 'Mini Book', icon: '📖' },
        { id: 'icecream', nameId: 'Es Krim', nameEn: 'Ice Cream', icon: '🍦' }
    ];

    const MASCOT_EXPRESSIONS = [
        { id: 'happy', nameId: 'Senang', nameEn: 'Happy', icon: '😄' },
        { id: 'normal', nameId: 'Normal', nameEn: 'Normal', icon: '😊' },
        { id: 'excited', nameId: 'Berbinar', nameEn: 'Excited', icon: '🤩' },
        { id: 'love', nameId: 'Jatuh Cinta', nameEn: 'In Love', icon: '😍' },
        { id: 'wink', nameId: 'Kedip Lucu', nameEn: 'Wink', icon: '😉' },
        { id: 'blush', nameId: 'Malu-malu', nameEn: 'Shy Blush', icon: '🥰' },
        { id: 'cool', nameId: 'Santai Keren', nameEn: 'Cool', icon: '😎' },
        { id: 'oops', nameId: 'Kaget', nameEn: 'Oops', icon: '🙈' },
        { id: 'angry', nameId: 'Cemberut', nameEn: 'Pouty', icon: '😤' },
        { id: 'sleepy', nameId: 'Ngantuk', nameEn: 'Sleepy', icon: '😴' }
    ];

    const MASCOT_POSES = [
        { id: 'sit', nameId: 'Duduk Manis', nameEn: 'Sitting', icon: '🪑' },
        { id: 'wave', nameId: 'Melambai', nameEn: 'Waving', icon: '👋' },
        { id: 'cheer', nameId: 'Sorak Gembira', nameEn: 'Cheering', icon: '🙌' },
        { id: 'jump', nameId: 'Lompat Ceria', nameEn: 'Jumping', icon: '🦘' },
        { id: 'tilt', nameId: 'Miring Imut', nameEn: 'Head Tilt', icon: '🥺' },
        { id: 'peek', nameId: 'Mengintip', nameEn: 'Peeking', icon: '👀' },
        { id: 'dance', nameId: 'Joget Musik', nameEn: 'Dancing', icon: '💃' },
        { id: 'sleep', nameId: 'Santai Tidur', nameEn: 'Cozy Nap', icon: '💤' }
    ];

    const DEFAULT_MASCOT_CONFIG = {
        animal: 'cat',
        hat: 'none',
        face: 'none',
        extra: 'floatinghearts',
        expression: 'happy',
        pose: 'sit'
    };

    function hexToRgb(hex) {
        let clean = (hex || '#FFB870').replace('#', '').trim();
        if (clean.length === 3) clean = clean.split('').map(c => c + c).join('');
        if (!/^[0-9a-fA-F]{6}$/.test(clean)) clean = 'FFB870';
        const num = parseInt(clean, 16);
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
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

    function getAnimalMeta(animalId) {
        return MASCOT_ANIMALS.find(a => a.id === animalId) || MASCOT_ANIMALS[0];
    }

    function normalizeConfig(cfg) {
        if (!cfg || typeof cfg !== 'object') return { ...DEFAULT_MASCOT_CONFIG };
        const animal = MASCOT_ANIMALS.some(a => a.id === cfg.animal) ? cfg.animal : DEFAULT_MASCOT_CONFIG.animal;
        return {
            animal,
            hat: MASCOT_HATS.some(h => h.id === cfg.hat) ? cfg.hat : 'none',
            face: MASCOT_FACES.some(f => f.id === cfg.face) ? cfg.face : 'none',
            extra: MASCOT_EXTRAS.some(e => e.id === cfg.extra) ? cfg.extra : 'none',
            expression: MASCOT_EXPRESSIONS.some(ex => ex.id === cfg.expression) ? cfg.expression : 'happy',
            pose: MASCOT_POSES.some(p => p.id === cfg.pose) ? cfg.pose : 'sit'
        };
    }

    // Encode ringkas untuk Balapan Online: "kawaii2:lion|crown|none|heart|happy|cheer"
    function encodeMascotString(cfg) {
        const c = normalizeConfig(cfg);
        return `kawaii2:${c.animal}|${c.hat}|${c.face}|${c.extra}|${c.expression}|${c.pose}`;
    }

    function decodeMascotString(str) {
        if (typeof str === 'string' && str.startsWith('kawaii2:')) {
            const parts = str.slice(8).split('|');
            return normalizeConfig({
                animal: parts[0],
                hat: parts[1],
                face: parts[2],
                extra: parts[3],
                expression: parts[4],
                pose: parts[5]
            });
        }
        if (typeof str === 'string' && str.startsWith('kawaii:')) {
            const parts = str.slice(7).split('|');
            return normalizeConfig({
                animal: parts[0],
                hat: parts[2],
                face: parts[3],
                extra: parts[4]
            });
        }
        return null;
    }

    function renderMascotSVG(config, options = {}) {
        const c = normalizeConfig(config);
        const meta = getAnimalMeta(c.animal);
        const expression = options.expression || c.expression || 'happy';
        const pose = options.pose || c.pose || 'sit';
        const sizeClass = options.className || 'w-full h-full';

        const base = meta.defaultColor;
        const light = mixColor(base, '#FFFDF9', 0.64);
        const dark = mixColor(base, '#4A2E2B', 0.28);
        const deeper = mixColor(base, '#3A211E', 0.48);
        const innerEar = '#FFD0DC';
        const blush = '#FF94B2';
        const sw = '3.1';

        // Transformasi Gaya Posisi (Pose)
        let wholeTransform = '';
        let headTransform = '';
        let poseDecorSvg = '';

        if (pose === 'jump') {
            wholeTransform = 'translate(0, -8)';
            poseDecorSvg = `
                <ellipse cx="70" cy="128" rx="22" ry="4" fill="#4A2E2B" opacity="0.14"/>
                <path d="M24 106 L30 112 M116 106 L110 112" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round"/>
            `;
        } else if (pose === 'tilt') {
            headTransform = 'rotate(-9 70 72)';
        } else if (pose === 'peek') {
            wholeTransform = 'translate(0, 18)';
            poseDecorSvg = `
                <line x1="16" y1="126" x2="124" y2="126" stroke="${STROKE}" stroke-width="3.2" stroke-linecap="round"/>
            `;
        } else if (pose === 'dance') {
            wholeTransform = 'rotate(6 70 95)';
            poseDecorSvg = `
                <text x="14" y="38" font-size="15" fill="#EC4899" font-weight="bold">♪</text>
                <text x="112" y="34" font-size="14" fill="#F59E0B" font-weight="bold">♫</text>
            `;
        } else if (pose === 'sleep') {
            wholeTransform = 'translate(0, 10) rotate(-4 70 95)';
            poseDecorSvg = `
                <text x="102" y="34" font-family="Fredoka, sans-serif" font-weight="700" font-size="13" fill="${STROKE}">zZz</text>
            `;
        }

        // 0. Sayap / Back Extra (di belakang badan)
        let backExtraSvg = '';
        if (c.extra === 'wings') {
            backExtraSvg = `
                <g fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.6" stroke-linejoin="round">
                    <path d="M44 95 C20 82, 14 96, 26 104 C18 110, 28 118, 46 108 Z"/>
                    <path d="M96 95 C120 82, 126 96, 114 104 C122 110, 112 118, 94 108 Z"/>
                </g>
            `;
        }

        // 1. Ekor / Bagian Belakang khusus hewan
        let tailSvg = '';
        if (c.animal === 'cat' || c.animal === 'tiger') {
            tailSvg = `
                <path d="M94 106 C112 104, 118 86, 108 78 C102 74, 98 82, 102 88 C105 93, 101 99, 92 99"
                    fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
            `;
        } else if (c.animal === 'lion') {
            tailSvg = `
                <path d="M94 106 C110 104, 115 92, 110 85" fill="none" stroke="${STROKE}" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="111" cy="83" r="6" fill="#C97A32" stroke="${STROKE}" stroke-width="2.5"/>
            `;
        } else if (c.animal === 'dog' || c.animal === 'husky') {
            tailSvg = `
                <path d="M93 103 C108 98, 115 86, 109 80 C104 76, 98 85, 92 95"
                    fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
            `;
        } else if (c.animal === 'fox') {
            tailSvg = `
                <path d="M92 108 C114 110, 124 90, 114 78 C106 72, 96 86, 91 98 Z"
                    fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                <path d="M114 78 C119 83, 117 91, 110 92 C107 87, 109 80, 114 78 Z"
                    fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.2" stroke-linejoin="round"/>
            `;
        } else if (c.animal === 'monkey') {
            tailSvg = `
                <path d="M93 105 C115 106, 120 82, 108 78 C102 76, 101 84, 106 86" fill="none" stroke="${base}" stroke-width="6" stroke-linecap="round"/>
                <path d="M93 105 C115 106, 120 82, 108 78 C102 76, 101 84, 106 86" fill="none" stroke="${STROKE}" stroke-width="2.2" stroke-linecap="round"/>
            `;
        } else if (c.animal === 'turtle') {
            tailSvg = `
                <ellipse cx="96" cy="96" rx="18" ry="19" fill="#6BB359" stroke="${STROKE}" stroke-width="${sw}"/>
                <path d="M88 86 L104 86 M85 96 L109 96 M89 106 L105 106" stroke="${STROKE}" stroke-width="2" opacity="0.55"/>
            `;
        } else if (c.animal === 'hedgehog') {
            tailSvg = `
                <g fill="#8B5A3C" stroke="${STROKE}" stroke-width="2.8">
                    <circle cx="38" cy="84" r="14"/>
                    <circle cx="102" cy="84" r="14"/>
                    <circle cx="42" cy="104" r="13"/>
                    <circle cx="98" cy="104" r="13"/>
                    <circle cx="70" cy="70" r="44"/>
                </g>
            `;
        } else if (c.animal === 'dino') {
            tailSvg = `
                <path d="M92 108 C112 110, 120 100, 115 92 C109 88, 100 94, 92 98 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                <polygon points="103,92 107,85 111,93" fill="#FBBF24" stroke="${STROKE}" stroke-width="2"/>
            `;
        } else if (c.animal === 'unicorn') {
            tailSvg = `
                <path d="M94 104 C112 106, 120 92, 112 84 C105 80, 99 88, 93 96 Z" fill="#F9A8D4" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                <path d="M98 102 C110 102, 114 94, 110 89" fill="none" stroke="#93C5FD" stroke-width="3" stroke-linecap="round"/>
            `;
        } else if (c.animal === 'bunny' || c.animal === 'deer' || c.animal === 'bear' || c.animal === 'sheep' || c.animal === 'hamster') {
            tailSvg = `
                <circle cx="98" cy="104" r="8" fill="${c.animal === 'bunny' || c.animal === 'sheep' ? '#FFFDF9' : light}" stroke="${STROKE}" stroke-width="${sw}"/>
            `;
        }

        // 2. Badan Chibi + Tangan & Kaki sesuai Pose!
        const bodyFill = c.animal === 'panda' ? '#FFFDF9' : (c.animal === 'husky' ? '#E5E7EB' : base);
        const bellyFill = (c.animal === 'penguin' || c.animal === 'fox' || c.animal === 'cat' || c.animal === 'husky' || c.animal === 'hamster') ? '#FFFDF9' : light;
        const limbFill = c.animal === 'panda' ? '#3B3538' : (c.animal === 'duck' || c.animal === 'penguin' ? '#FFA94D' : base);
        const armFill = c.animal === 'panda' ? '#3B3538' : base;

        let bodySvg = `
            <ellipse cx="70" cy="100" rx="26" ry="21" fill="${bodyFill}" stroke="${STROKE}" stroke-width="${sw}"/>
            <ellipse cx="70" cy="103" rx="16" ry="13" fill="${bellyFill}"/>
        `;

        if (c.animal === 'panda') {
            bodySvg += `<path d="M46 92 Q70 100 94 92 Q95 84 70 84 Q45 84 46 92 Z" fill="#3B3538"/>`;
        } else if (c.animal === 'cow') {
            bodySvg += `
                <ellipse cx="83" cy="98" rx="7" ry="6" fill="#8C5A3C" opacity="0.85"/>
                <ellipse cx="55" cy="105" rx="6" ry="5" fill="#8C5A3C" opacity="0.85"/>
            `;
        } else if (c.animal === 'tiger') {
            bodySvg += `
                <path d="M47 98 L54 99 M48 105 L55 105 M93 98 L86 99 M92 105 L85 105" stroke="${STROKE}" stroke-width="2.4" stroke-linecap="round"/>
            `;
        }

        // Kaki & Lengan menyesuaikan Pose
        const footY = pose === 'jump' ? 114 : 117;
        const leftFootRot = pose === 'jump' ? 'transform="rotate(-22 54 114)"' : '';
        const rightFootRot = pose === 'jump' ? 'transform="rotate(22 86 114)"' : '';

        // Lengan kiri & kanan berdasarkan pose
        let leftArmSvg = `<ellipse cx="49" cy="100" rx="6.5" ry="9" transform="rotate(20 49 100)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;
        let rightArmSvg = `<ellipse cx="91" cy="100" rx="6.5" ry="9" transform="rotate(-20 91 100)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;

        if (pose === 'wave') {
            rightArmSvg = `<ellipse cx="99" cy="84" rx="6.5" ry="10.5" transform="rotate(42 99 84)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;
        } else if (pose === 'cheer' || pose === 'jump') {
            leftArmSvg = `<ellipse cx="41" cy="84" rx="6.5" ry="10.5" transform="rotate(-42 41 84)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;
            rightArmSvg = `<ellipse cx="99" cy="84" rx="6.5" ry="10.5" transform="rotate(42 99 84)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;
        } else if (pose === 'dance') {
            leftArmSvg = `<ellipse cx="41" cy="87" rx="6.5" ry="10" transform="rotate(-55 41 87)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;
            rightArmSvg = `<ellipse cx="97" cy="100" rx="6.5" ry="10" transform="rotate(-35 97 100)" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;
        } else if (pose === 'peek') {
            leftArmSvg = `<ellipse cx="52" cy="102" rx="7" ry="6" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;
            rightArmSvg = `<ellipse cx="88" cy="102" rx="7" ry="6" fill="${armFill}" stroke="${STROKE}" stroke-width="2.8"/>`;
        }

        if (c.animal === 'duck' || c.animal === 'penguin') {
            bodySvg += `
                ${pose === 'cheer' || pose === 'jump'
                    ? `<ellipse cx="40" cy="86" rx="7" ry="11" transform="rotate(-45 40 86)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                       <ellipse cx="100" cy="86" rx="7" ry="11" transform="rotate(45 100 86)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>`
                    : pose === 'wave'
                    ? `<ellipse cx="44" cy="98" rx="7" ry="12" transform="rotate(18 44 98)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                       <ellipse cx="100" cy="86" rx="7" ry="11" transform="rotate(45 100 86)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>`
                    : `<ellipse cx="44" cy="98" rx="7" ry="12" transform="rotate(18 44 98)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                       <ellipse cx="96" cy="98" rx="7" ry="12" transform="rotate(-18 96 98)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>`
                }
                <ellipse cx="58" cy="${footY + 2}" rx="8" ry="4.5" ${leftFootRot} fill="#FFA94D" stroke="${STROKE}" stroke-width="2.8"/>
                <ellipse cx="82" cy="${footY + 2}" rx="8" ry="4.5" ${rightFootRot} fill="#FFA94D" stroke="${STROKE}" stroke-width="2.8"/>
            `;
        } else {
            bodySvg += `
                <ellipse cx="54" cy="${footY}" rx="9.5" ry="6.5" ${leftFootRot} fill="${limbFill}" stroke="${STROKE}" stroke-width="${sw}"/>
                <ellipse cx="54" cy="${footY}" rx="4.5" ry="3" ${leftFootRot} fill="${c.animal === 'panda' ? '#6D6568' : innerEar}" opacity="0.8"/>
                <ellipse cx="86" cy="${footY}" rx="9.5" ry="6.5" ${rightFootRot} fill="${limbFill}" stroke="${STROKE}" stroke-width="${sw}"/>
                <ellipse cx="86" cy="${footY}" rx="4.5" ry="3" ${rightFootRot} fill="${c.animal === 'panda' ? '#6D6568' : innerEar}" opacity="0.8"/>
                ${leftArmSvg}
                ${rightArmSvg}
            `;
        }

        // 3. Telinga / Surai / Tanduk (Bagian Kepala)
        let earsSvg = '';
        switch (c.animal) {
            case 'cat':
            case 'tiger':
            case 'husky':
                earsSvg = `
                    <path d="M38 56 L30 24 Q30 19 36 22 L58 38 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M39 50 L35 31 L50 40 Z" fill="${innerEar}"/>
                    <path d="M102 56 L110 24 Q110 19 104 22 L82 38 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M101 50 L105 31 L90 40 Z" fill="${innerEar}"/>
                `;
                break;
            case 'lion':
                // Surai singa berbentuk kelopak awan melingkar super gemoy!
                earsSvg = `
                    <g fill="#D9822B" stroke="${STROKE}" stroke-width="3">
                        <circle cx="70" cy="27" r="14"/>
                        <circle cx="91" cy="33" r="14"/>
                        <circle cx="105" cy="50" r="14"/>
                        <circle cx="106" cy="71" r="14"/>
                        <circle cx="93" cy="87" r="14"/>
                        <circle cx="70" cy="92" r="14"/>
                        <circle cx="47" cy="87" r="14"/>
                        <circle cx="34" cy="71" r="14"/>
                        <circle cx="35" cy="50" r="14"/>
                        <circle cx="49" cy="33" r="14"/>
                    </g>
                    <circle cx="44" cy="37" r="10" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="44" cy="37" r="5" fill="${innerEar}"/>
                    <circle cx="96" cy="37" r="10" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="96" cy="37" r="5" fill="${innerEar}"/>
                `;
                break;
            case 'dog':
                earsSvg = `
                    <path d="M38 46 C22 46, 15 68, 22 82 C27 90, 38 82, 41 68 Z" fill="${dark}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M102 46 C118 46, 125 68, 118 82 C113 90, 102 82, 99 68 Z" fill="${dark}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                `;
                break;
            case 'bear':
            case 'hamster':
                earsSvg = `
                    <circle cx="38" cy="36" r="13" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="38" cy="36" r="6.5" fill="${innerEar}"/>
                    <circle cx="102" cy="36" r="13" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="102" cy="36" r="6.5" fill="${innerEar}"/>
                `;
                break;
            case 'koala':
                earsSvg = `
                    <circle cx="31" cy="50" r="17" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="32" cy="51" r="9.5" fill="#FFFDF9"/>
                    <circle cx="109" cy="50" r="17" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="108" cy="51" r="9.5" fill="#FFFDF9"/>
                `;
                break;
            case 'monkey':
                earsSvg = `
                    <circle cx="30" cy="60" r="12" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="31" cy="60" r="6.5" fill="#FDE4C8"/>
                    <circle cx="110" cy="60" r="12" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <circle cx="109" cy="60" r="6.5" fill="#FDE4C8"/>
                `;
                break;
            case 'elephant':
                earsSvg = `
                    <ellipse cx="26" cy="60" rx="18" ry="22" transform="rotate(-12 26 60)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="28" cy="62" rx="10" ry="13" transform="rotate(-12 28 62)" fill="${innerEar}" opacity="0.75"/>
                    <ellipse cx="114" cy="60" rx="18" ry="22" transform="rotate(12 114 60)" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>
                    <ellipse cx="112" cy="62" rx="10" ry="13" transform="rotate(12 112 62)" fill="${innerEar}" opacity="0.75"/>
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
            case 'unicorn':
                earsSvg = `
                    <path d="M40 54 L33 26 Q34 22 40 25 L56 38 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M41 48 L38 32 L50 40 Z" fill="${innerEar}"/>
                    <path d="M100 54 L107 26 Q106 22 100 25 L84 38 Z" fill="${base}" stroke="${STROKE}" stroke-width="${sw}" stroke-linejoin="round"/>
                    <path d="M99 48 L102 32 L90 40 Z" fill="${innerEar}"/>
                    <!-- Tanduk emas unicorn -->
                    <polygon points="64,34 70,11 76,34" fill="#FDE047" stroke="${STROKE}" stroke-width="2.6" stroke-linejoin="round"/>
                    <line x1="67" y1="23" x2="73" y2="25" stroke="${STROKE}" stroke-width="1.6"/>
                    <line x1="65" y1="29" x2="75" y2="31" stroke="${STROKE}" stroke-width="1.6"/>
                `;
                break;
            case 'dino':
                earsSvg = `
                    <polygon points="56,34 62,21 68,32" fill="#FBBF24" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                    <polygon points="69,32 76,20 82,34" fill="#FB923C" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                `;
                break;
            case 'hedgehog':
                earsSvg = `
                    <circle cx="42" cy="42" r="8" fill="${base}" stroke="${STROKE}" stroke-width="2.8"/>
                    <circle cx="98" cy="42" r="8" fill="${base}" stroke="${STROKE}" stroke-width="2.8"/>
                `;
                break;
            default:
                earsSvg = '';
        }

        // 4. Kepala Chibi
        const headRx = c.animal === 'lion' ? 33 : 38;
        const headRy = c.animal === 'lion' ? 29 : 32;
        let headSvg = `<ellipse cx="70" cy="64" rx="${headRx}" ry="${headRy}" fill="${base}" stroke="${STROKE}" stroke-width="${sw}"/>`;

        if (c.animal === 'cat') {
            headSvg += `
                <path d="M64 34 L65 44 M70 33 L70 46 M76 34 L75 44" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>
                <ellipse cx="70" cy="76" rx="22" ry="14" fill="#FFFDF9" opacity="0.85"/>
                <path d="M27 65 L37 67 M26 72 L37 72" stroke="${STROKE}" stroke-width="2" stroke-linecap="round"/>
                <path d="M113 65 L103 67 M114 72 L103 72" stroke="${STROKE}" stroke-width="2" stroke-linecap="round"/>
            `;
        } else if (c.animal === 'tiger') {
            headSvg += `
                <path d="M63 34 L65 44 M70 33 L70 46 M77 34 L75 44" stroke="${STROKE}" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M35 58 L44 60 M34 66 L43 66 M105 58 L96 60 M106 66 L97 66" stroke="${STROKE}" stroke-width="2.8" stroke-linecap="round"/>
                <ellipse cx="70" cy="77" rx="18" ry="12" fill="#FFFDF9" opacity="0.9"/>
            `;
        } else if (c.animal === 'lion') {
            headSvg += `<ellipse cx="70" cy="75" rx="14" ry="10" fill="${light}"/>`;
        } else if (c.animal === 'panda') {
            headSvg += `
                <ellipse cx="52" cy="64" rx="10" ry="12" transform="rotate(14 52 64)" fill="#3B3538"/>
                <ellipse cx="88" cy="64" rx="10" ry="12" transform="rotate(-14 88 64)" fill="#3B3538"/>
            `;
        } else if (c.animal === 'sloth') {
            headSvg += `
                <ellipse cx="70" cy="67" rx="31" ry="24" fill="#FFF3E4"/>
                <ellipse cx="51" cy="64" rx="11" ry="8" transform="rotate(-14 51 64)" fill="#9E7353"/>
                <ellipse cx="89" cy="64" rx="11" ry="8" transform="rotate(14 89 64)" fill="#9E7353"/>
            `;
        } else if (c.animal === 'penguin' || c.animal === 'husky') {
            headSvg += `
                <path d="M40 65 C40 46, 58 42, 70 52 C82 42, 100 46, 100 65 C100 84, 86 93, 70 93 C54 93, 40 84, 40 65 Z" fill="#FFFDF9"/>
            `;
        } else if (c.animal === 'fox' || c.animal === 'hamster') {
            headSvg += `
                <path d="M35 68 C45 64, 56 72, 70 72 C84 72, 95 64, 105 68 C102 86, 87 95, 70 95 C53 95, 38 86, 35 68 Z" fill="#FFFDF9"/>
            `;
        } else if (c.animal === 'monkey') {
            headSvg += `
                <path d="M43 60 C43 46, 58 45, 70 53 C82 45, 97 46, 97 60 C99 78, 86 91, 70 91 C54 91, 41 78, 43 60 Z" fill="#FDE4C8"/>
            `;
        } else if (c.animal === 'bear' || c.animal === 'dog') {
            headSvg += `<ellipse cx="70" cy="75" rx="14" ry="10.5" fill="${light}"/>`;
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
                <g fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.8">
                    <circle cx="46" cy="42" r="10"/><circle cx="58" cy="36" r="11"/><circle cx="72" cy="35" r="12"/>
                    <circle cx="85" cy="37" r="11"/><circle cx="95" cy="43" r="9.5"/>
                </g>
                <path d="M46 42 Q70 50 95 43 Q92 34 70 33 Q48 34 46 42 Z" fill="#FFFDF9"/>
            `;
        } else if (c.animal === 'unicorn') {
            headSvg += `
                <path d="M52 36 Q66 28 74 40 Q62 45 52 36 Z" fill="#F9A8D4" stroke="${STROKE}" stroke-width="2"/>
                <path d="M72 34 Q86 30 90 42 Q78 44 72 34 Z" fill="#93C5FD" stroke="${STROKE}" stroke-width="2"/>
            `;
        } else if (c.animal === 'frog' || c.animal === 'turtle' || c.animal === 'dino') {
            headSvg += `<ellipse cx="70" cy="79" rx="22" ry="11" fill="${light}" opacity="0.85"/>`;
        }

        // 5. Pipi Merona
        const blushY = c.animal === 'frog' ? 70 : 72;
        const blushOp = (expression === 'blush' || c.face === 'extrablush') ? '0.92' : '0.65';
        const blushRx = (expression === 'blush' || c.face === 'extrablush') ? '10' : '7.5';
        const blushSvg = `
            <ellipse cx="44" cy="${blushY}" rx="${blushRx}" ry="5" fill="${blush}" opacity="${blushOp}"/>
            <ellipse cx="96" cy="${blushY}" rx="${blushRx}" ry="5" fill="${blush}" opacity="${blushOp}"/>
        `;

        // 6. Mata & Ekspresi (10 Ekspresi!)
        const eyeY = c.animal === 'frog' ? 37 : 63;
        const leftEyeX = c.animal === 'frog' ? 48 : 53;
        const rightEyeX = c.animal === 'frog' ? 92 : 87;
        const lineEyeColor = c.animal === 'panda' ? '#FFFDF9' : STROKE;

        let eyesSvg = '';
        if (expression === 'happy' || expression === 'blush') {
            eyesSvg = `
                <path d="M${leftEyeX - 6} ${eyeY + 2} Q${leftEyeX} ${eyeY - 6} ${leftEyeX + 6} ${eyeY + 2}" fill="none" stroke="${lineEyeColor}" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M${rightEyeX - 6} ${eyeY + 2} Q${rightEyeX} ${eyeY - 6} ${rightEyeX + 6} ${eyeY + 2}" fill="none" stroke="${lineEyeColor}" stroke-width="3.2" stroke-linecap="round"/>
            `;
        } else if (expression === 'excited') {
            eyesSvg = `
                <circle cx="${leftEyeX}" cy="${eyeY}" r="6.8" fill="#3A211E"/>
                <polygon points="${leftEyeX},${eyeY - 4} ${leftEyeX + 1.5},${eyeY - 1} ${leftEyeX + 4.5},${eyeY} ${leftEyeX + 1.5},${eyeY + 1} ${leftEyeX},${eyeY + 4} ${leftEyeX - 1.5},${eyeY + 1} ${leftEyeX - 4.5},${eyeY} ${leftEyeX - 1.5},${eyeY - 1}" fill="#FDE047"/>
                <circle cx="${rightEyeX}" cy="${eyeY}" r="6.8" fill="#3A211E"/>
                <polygon points="${rightEyeX},${eyeY - 4} ${rightEyeX + 1.5},${eyeY - 1} ${rightEyeX + 4.5},${eyeY} ${rightEyeX + 1.5},${eyeY + 1} ${rightEyeX},${eyeY + 4} ${rightEyeX - 1.5},${eyeY + 1} ${rightEyeX - 4.5},${eyeY} ${rightEyeX - 1.5},${eyeY - 1}" fill="#FDE047"/>
            `;
        } else if (expression === 'love') {
            eyesSvg = `
                <path d="M${leftEyeX} ${eyeY + 6} C${leftEyeX - 9} ${eyeY}, ${leftEyeX - 8} ${eyeY - 8}, ${leftEyeX} ${eyeY - 3} C${leftEyeX + 8} ${eyeY - 8}, ${leftEyeX + 9} ${eyeY}, ${leftEyeX} ${eyeY + 6} Z" fill="#F43F5E" stroke="${STROKE}" stroke-width="1.6"/>
                <path d="M${rightEyeX} ${eyeY + 6} C${rightEyeX - 9} ${eyeY}, ${rightEyeX - 8} ${eyeY - 8}, ${rightEyeX} ${eyeY - 3} C${rightEyeX + 8} ${eyeY - 8}, ${rightEyeX + 9} ${eyeY}, ${rightEyeX} ${eyeY + 6} Z" fill="#F43F5E" stroke="${STROKE}" stroke-width="1.6"/>
            `;
        } else if (expression === 'wink') {
            eyesSvg = `
                <circle cx="${leftEyeX}" cy="${eyeY}" r="6.2" fill="#3A211E"/>
                <circle cx="${leftEyeX - 2}" cy="${eyeY - 2}" r="2.3" fill="#FFFFFF"/>
                <circle cx="${leftEyeX + 2}" cy="${eyeY + 2}" r="1.1" fill="#FFFFFF"/>
                <path d="M${rightEyeX - 6} ${eyeY + 1} Q${rightEyeX} ${eyeY - 6} ${rightEyeX + 6} ${eyeY + 1}" fill="none" stroke="${lineEyeColor}" stroke-width="3.2" stroke-linecap="round"/>
            `;
        } else if (expression === 'cool') {
            eyesSvg = `
                <line x1="${leftEyeX - 7}" y1="${eyeY - 2}" x2="${leftEyeX + 7}" y2="${eyeY - 2}" stroke="${lineEyeColor}" stroke-width="3" stroke-linecap="round"/>
                <circle cx="${leftEyeX}" cy="${eyeY + 2}" r="4.5" fill="#3A211E"/>
                <circle cx="${leftEyeX - 1.5}" cy="${eyeY + 0.5}" r="1.6" fill="#FFFFFF"/>
                <line x1="${rightEyeX - 7}" y1="${eyeY - 2}" x2="${rightEyeX + 7}" y2="${eyeY - 2}" stroke="${lineEyeColor}" stroke-width="3" stroke-linecap="round"/>
                <circle cx="${rightEyeX}" cy="${eyeY + 2}" r="4.5" fill="#3A211E"/>
                <circle cx="${rightEyeX - 1.5}" cy="${eyeY + 0.5}" r="1.6" fill="#FFFFFF"/>
            `;
        } else if (expression === 'angry') {
            eyesSvg = `
                <circle cx="${leftEyeX}" cy="${eyeY + 1}" r="5.5" fill="#3A211E"/>
                <circle cx="${leftEyeX - 1.5}" cy="${eyeY - 0.5}" r="1.8" fill="#FFFFFF"/>
                <line x1="${leftEyeX - 6}" y1="${eyeY - 8}" x2="${leftEyeX + 6}" y2="${eyeY - 4}" stroke="${lineEyeColor}" stroke-width="3" stroke-linecap="round"/>
                <circle cx="${rightEyeX}" cy="${eyeY + 1}" r="5.5" fill="#3A211E"/>
                <circle cx="${rightEyeX - 1.5}" cy="${eyeY - 0.5}" r="1.8" fill="#FFFFFF"/>
                <line x1="${rightEyeX + 6}" y1="${eyeY - 8}" x2="${rightEyeX - 6}" y2="${eyeY - 4}" stroke="${lineEyeColor}" stroke-width="3" stroke-linecap="round"/>
                <path d="M104 42 L108 46 M108 42 L104 46" stroke="#EF4444" stroke-width="2.4" stroke-linecap="round"/>
            `;
        } else if (expression === 'oops') {
            eyesSvg = `
                <path d="M${leftEyeX - 5} ${eyeY - 4} L${leftEyeX + 3} ${eyeY} L${leftEyeX - 5} ${eyeY + 4}" fill="none" stroke="${lineEyeColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M${rightEyeX + 5} ${eyeY - 4} L${rightEyeX - 3} ${eyeY} L${rightEyeX + 5} ${eyeY + 4}" fill="none" stroke="${lineEyeColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M106 46 Q110 53 106 56 Q102 53 106 46 Z" fill="#7DD3FC" stroke="${STROKE}" stroke-width="1.8"/>
            `;
        } else if (expression === 'sleepy') {
            eyesSvg = `
                <path d="M${leftEyeX - 6} ${eyeY} Q${leftEyeX} ${eyeY + 5} ${leftEyeX + 6} ${eyeY}" fill="none" stroke="${lineEyeColor}" stroke-width="3" stroke-linecap="round"/>
                <path d="M${rightEyeX - 6} ${eyeY} Q${rightEyeX} ${eyeY + 5} ${rightEyeX + 6} ${eyeY}" fill="none" stroke="${lineEyeColor}" stroke-width="3" stroke-linecap="round"/>
                ${pose !== 'sleep' ? `<text x="98" y="34" font-family="Fredoka, sans-serif" font-weight="700" font-size="12" fill="${STROKE}">zZz</text>` : ''}
            `;
        } else {
            eyesSvg = `
                <circle cx="${leftEyeX}" cy="${eyeY}" r="6.2" fill="#3A211E"/>
                <circle cx="${leftEyeX - 2}" cy="${eyeY - 2}" r="2.3" fill="#FFFFFF"/>
                <circle cx="${leftEyeX + 2}" cy="${eyeY + 2}" r="1.1" fill="#FFFFFF"/>
                <circle cx="${rightEyeX}" cy="${eyeY}" r="6.2" fill="#3A211E"/>
                <circle cx="${rightEyeX - 2}" cy="${eyeY - 2}" r="2.3" fill="#FFFFFF"/>
                <circle cx="${rightEyeX + 2}" cy="${eyeY + 2}" r="1.1" fill="#FFFFFF"/>
            `;
        }

        // Hidung & Mulut
        let mouthSvg = '';
        if (c.animal === 'duck' || c.animal === 'penguin') {
            mouthSvg = `
                <ellipse cx="70" cy="70" rx="8.5" ry="5.2" fill="#FFA94D" stroke="${STROKE}" stroke-width="2.5"/>
                <path d="M64 70 Q70 74 76 70" fill="none" stroke="${STROKE}" stroke-width="1.8" stroke-linecap="round"/>
            `;
        } else if (c.animal === 'elephant') {
            mouthSvg = `
                <path d="M66 66 C65 78, 66 86, 75 84 C79 83, 79 78, 75 78 C73 78, 73 74, 74 66" fill="${base}" stroke="${STROKE}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            `;
        } else if (c.animal === 'frog' || c.animal === 'turtle' || c.animal === 'dino') {
            mouthSvg = expression === 'oops'
                ? `<circle cx="70" cy="69" r="4" fill="#FF8FA3" stroke="${STROKE}" stroke-width="2.2"/>`
                : expression === 'angry'
                ? `<path d="M62 72 Q70 67 78 72" fill="none" stroke="${STROKE}" stroke-width="2.6" stroke-linecap="round"/>`
                : `<path d="M58 67 Q70 76 82 67" fill="none" stroke="${STROKE}" stroke-width="2.8" stroke-linecap="round"/>`;
        } else if (c.animal === 'cow') {
            mouthSvg = expression === 'oops'
                ? `<circle cx="70" cy="83" r="3" fill="${STROKE}"/>`
                : `<path d="M64 81 Q70 86 76 81" fill="none" stroke="${STROKE}" stroke-width="2.4" stroke-linecap="round"/>`;
        } else {
            const noseColor = (c.animal === 'bunny' || c.animal === 'sheep' || c.animal === 'hamster' || c.animal === 'unicorn') ? '#FF8FA3' : STROKE;
            const noseSvg = c.animal === 'koala'
                ? `<ellipse cx="70" cy="68" rx="5.5" ry="7.2" fill="#4A3B3B"/>`
                : `<ellipse cx="70" cy="68" rx="3.8" ry="2.6" fill="${noseColor}"/>`;
            if (expression === 'oops') {
                mouthSvg = `${noseSvg}<circle cx="70" cy="76" r="3.6" fill="#FF8FA3" stroke="${STROKE}" stroke-width="2.2"/>`;
            } else if (expression === 'angry') {
                mouthSvg = `${noseSvg}<path d="M64 77 Q70 73 76 77" fill="none" stroke="${STROKE}" stroke-width="2.4" stroke-linecap="round"/>`;
            } else if (expression === 'excited' || expression === 'love' || c.animal === 'dog' || c.animal === 'husky') {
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

        // 7. Aksesoris Wajah (10 Pilihan!)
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
        } else if (c.face === 'sunglasses') {
            faceAccSvg = `
                <g stroke="${STROKE}" stroke-width="2.4">
                    <rect x="${leftEyeX - 12}" y="${eyeY - 8}" width="24" height="16" rx="6" fill="#27272A"/>
                    <rect x="${rightEyeX - 12}" y="${eyeY - 8}" width="24" height="16" rx="6" fill="#27272A"/>
                    <line x1="${leftEyeX + 12}" y1="${eyeY - 2}" x2="${rightEyeX - 12}" y2="${eyeY - 2}" stroke-width="3"/>
                    <line x1="${leftEyeX - 7}" y1="${eyeY - 4}" x2="${leftEyeX - 2}" y2="${eyeY + 3}" stroke="#FFFFFF" stroke-width="2" opacity="0.5"/>
                    <line x1="${rightEyeX - 7}" y1="${eyeY - 4}" x2="${rightEyeX - 2}" y2="${eyeY + 3}" stroke="#FFFFFF" stroke-width="2" opacity="0.5"/>
                </g>
            `;
        } else if (c.face === 'bandaid') {
            faceAccSvg = `
                <g transform="translate(86, 66) rotate(-18)">
                    <rect x="0" y="0" width="16" height="7" rx="3.5" fill="#FDE68A" stroke="${STROKE}" stroke-width="1.8"/>
                    <rect x="5" y="1" width="6" height="5" fill="#FEF3C7"/>
                    <circle cx="3" cy="3.5" r="0.8" fill="${STROKE}"/><circle cx="13" cy="3.5" r="0.8" fill="${STROKE}"/>
                </g>
            `;
        } else if (c.face === 'sparkles') {
            faceAccSvg = `
                <path d="M39 67 L41 62 L43 67 L48 69 L43 71 L41 76 L39 71 L34 69 Z" fill="#FDE047" stroke="${STROKE}" stroke-width="1.4"/>
                <path d="M99 67 L101 62 L103 67 L108 69 L103 71 L101 76 L99 71 L94 69 Z" fill="#FDE047" stroke="${STROKE}" stroke-width="1.4"/>
            `;
        } else if (c.face === 'cheekheart') {
            faceAccSvg = `
                <path d="M43 76 C39 73, 39 69, 43 71 C47 69, 47 73, 43 76 Z" fill="#F43F5E"/>
                <path d="M97 76 C93 73, 93 69, 97 71 C101 69, 101 73, 97 76 Z" fill="#F43F5E"/>
            `;
        } else if (c.face === 'mask') {
            faceAccSvg = `
                <path d="M53 71 Q70 67 87 71 L85 84 Q70 89 55 84 Z" fill="#E0F2FE" stroke="${STROKE}" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M54 74 L38 69 M86 74 L102 69" stroke="${STROKE}" stroke-width="1.8"/>
                <path d="M67 77 Q70 74 73 77 Q70 81 67 77 Z" fill="#FF8FAB"/>
            `;
        } else if (c.face === 'mustache') {
            faceAccSvg = `
                <path d="M70 72 C65 69, 57 71, 56 76 C61 77, 67 76, 70 74 C73 76, 79 77, 84 76 C83 71, 75 69, 70 72 Z" fill="#4A2E2B"/>
            `;
        }

        // 8. Aksesoris Kepala (14 Pilihan!)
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
        } else if (c.hat === 'witch') {
            hatSvg = `
                <g transform="translate(70, 32)">
                    <ellipse cx="0" cy="6" rx="28" ry="6" fill="#6D28D9" stroke="${STROKE}" stroke-width="2.6"/>
                    <path d="M-16 4 L-2 -22 L12 -14 L16 4 Z" fill="#7C3AED" stroke="${STROKE}" stroke-width="2.6" stroke-linejoin="round"/>
                    <path d="M-14 2 Q0 5 14 2" fill="none" stroke="#FDE047" stroke-width="3.2"/>
                </g>
            `;
        } else if (c.hat === 'chef') {
            hatSvg = `
                <g transform="translate(70, 27)" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.5">
                    <circle cx="-13" cy="-5" r="9"/><circle cx="0" cy="-10" r="10"/><circle cx="13" cy="-5" r="9"/>
                    <rect x="-15" y="-3" width="30" height="12" rx="3"/>
                </g>
            `;
        } else if (c.hat === 'halo') {
            hatSvg = `
                <ellipse cx="70" cy="18" rx="20" ry="5.5" fill="none" stroke="#FDE047" stroke-width="4.5"/>
                <ellipse cx="70" cy="18" rx="20" ry="5.5" fill="none" stroke="${STROKE}" stroke-width="1.4"/>
            `;
        } else if (c.hat === 'beret') {
            hatSvg = `
                <g transform="translate(70, 32)">
                    <path d="M-24 6 C-26 -8, 22 -12, 26 4 C16 10, -14 10, -24 6 Z" fill="#FB7185" stroke="${STROKE}" stroke-width="2.6"/>
                    <path d="M0 -6 L3 -12" stroke="${STROKE}" stroke-width="2.6" stroke-linecap="round"/>
                </g>
            `;
        } else if (c.hat === 'sprout') {
            hatSvg = `
                <g transform="translate(70, 33)">
                    <path d="M0 0 L0 -12" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>
                    <path d="M0 -10 C-10 -20, -16 -10, -3 -8 Z" fill="#4ADE80" stroke="${STROKE}" stroke-width="2"/>
                    <path d="M0 -10 C10 -20, 16 -10, 3 -8 Z" fill="#4ADE80" stroke="${STROKE}" stroke-width="2"/>
                </g>
            `;
        } else if (c.hat === 'grad') {
            hatSvg = `
                <g transform="translate(70, 28)">
                    <rect x="-13" y="0" width="26" height="9" rx="2" fill="#334155" stroke="${STROKE}" stroke-width="2.4"/>
                    <polygon points="0,-10 25,0 0,8 -25,0" fill="#1E293B" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round"/>
                    <path d="M20,1 L22,12" stroke="#FACC15" stroke-width="2.4" stroke-linecap="round"/>
                    <circle cx="22" cy="13" r="2.5" fill="#FACC15"/>
                </g>
            `;
        }

        // 9. Aksesoris Leher / Pegangan / Efek (14 Pilihan!)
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
        } else if (c.extra === 'tie') {
            extraSvg = `
                <g transform="translate(70, 93)">
                    <polygon points="-5,0 5,0 3,6 -3,6" fill="#3B82F6" stroke="${STROKE}" stroke-width="2"/>
                    <polygon points="-3,6 3,6 6,21 0,26 -6,21" fill="#60A5FA" stroke="${STROKE}" stroke-width="2.2" stroke-linejoin="round"/>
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
        } else if (c.extra === 'boba') {
            extraSvg = `
                <g transform="translate(70, 105)">
                    <line x1="0" y1="-17" x2="0" y2="-8" stroke="#FB7185" stroke-width="3.5" stroke-linecap="round"/>
                    <path d="M-9 -9 L9 -9 L7 12 Q0 14 -7 12 Z" fill="#FDE68A" stroke="${STROKE}" stroke-width="2.2" stroke-linejoin="round"/>
                    <ellipse cx="0" cy="-9" rx="9" ry="3" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2"/>
                    <circle cx="-3" cy="7" r="2" fill="${STROKE}"/><circle cx="2" cy="8" r="2" fill="${STROKE}"/><circle cx="0" cy="4" r="2" fill="${STROKE}"/>
                </g>
            `;
        } else if (c.extra === 'donut') {
            extraSvg = `
                <g transform="translate(70, 106)">
                    <circle cx="0" cy="0" r="12" fill="#FDBA74" stroke="${STROKE}" stroke-width="2.4"/>
                    <path d="M-11 -2 C-10 -12, 10 -12, 11 -2 C8 2, 5 -2, 0 2 C-5 -2, -8 2, -11 -2 Z" fill="#FF8FAB"/>
                    <circle cx="0" cy="0" r="4.2" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2"/>
                </g>
            `;
        } else if (c.extra === 'wand') {
            extraSvg = `
                <g transform="translate(97, 94) rotate(22)">
                    <line x1="0" y1="-12" x2="0" y2="20" stroke="#F472B6" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="0,-24 3,-16 11,-16 5,-11 7,-3 0,-8 -7,-3 -5,-11 -11,-16 -3,-16" fill="#FDE047" stroke="${STROKE}" stroke-width="2" stroke-linejoin="round"/>
                </g>
            `;
        } else if (c.extra === 'book') {
            extraSvg = `
                <g transform="translate(70, 106)">
                    <path d="M-14 -8 Q-7 -11 0 -7 Q7 -11 14 -8 L14 9 Q7 6 0 10 Q-7 6 -14 9 Z" fill="#FFFDF9" stroke="${STROKE}" stroke-width="2.2" stroke-linejoin="round"/>
                    <line x1="0" y1="-7" x2="0" y2="10" stroke="${STROKE}" stroke-width="2"/>
                </g>
            `;
        } else if (c.extra === 'icecream') {
            extraSvg = `
                <g transform="translate(96, 98) rotate(14)">
                    <polygon points="-7,0 7,0 0,16" fill="#FDBA74" stroke="${STROKE}" stroke-width="2.2" stroke-linejoin="round"/>
                    <circle cx="0" cy="-5" r="7.5" fill="#FBCFE8" stroke="${STROKE}" stroke-width="2.2"/>
                    <circle cx="0" cy="-12" r="2.2" fill="#EF4444"/>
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
                ${poseDecorSvg}
                <g transform="${wholeTransform}">
                    ${backExtraSvg}
                    ${tailSvg}
                    ${bodySvg}
                    <g transform="${headTransform}">
                        ${earsSvg}
                        ${headSvg}
                        ${blushSvg}
                        ${eyesSvg}
                        ${mouthSvg}
                        ${faceAccSvg}
                        ${hatSvg}
                    </g>
                    ${extraSvg}
                </g>
            </svg>
        `.trim();
    }

    function renderAnyMascot(mascotData, options = {}) {
        if (mascotData && typeof mascotData === 'object') {
            return renderMascotSVG(mascotData, options);
        }
        if (typeof mascotData === 'string' && (mascotData.startsWith('kawaii2:') || mascotData.startsWith('kawaii:'))) {
            return renderMascotSVG(decodeMascotString(mascotData), options);
        }
        return `<span class="inline-flex items-center justify-center leading-none">${mascotData || '🐱'}</span>`;
    }

    global.TypePawsMascot = {
        ANIMALS: MASCOT_ANIMALS,
        HATS: MASCOT_HATS,
        FACES: MASCOT_FACES,
        EXTRAS: MASCOT_EXTRAS,
        EXPRESSIONS: MASCOT_EXPRESSIONS,
        POSES: MASCOT_POSES,
        DEFAULT_CONFIG: DEFAULT_MASCOT_CONFIG,
        normalizeConfig,
        encodeMascotString,
        decodeMascotString,
        getAnimalMeta,
        renderSVG: renderMascotSVG,
        renderAny: renderAnyMascot
    };
})(window);
