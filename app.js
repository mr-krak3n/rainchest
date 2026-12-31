// ---------------------------------------------------------------- Items
// Cada icono son 12 filas de píxeles; cada letra es un color de la paleta.
// Las filas de 6 letras se reflejan para formar un dibujo simétrico de 12.
const palette = {
    k: '#0D1030', w: '#F4F4FF', s: '#AEB6E8', d: '#5660A3', a: '#8A8FA8', z: '#5A5F7A',
    b: '#A4552A', n: '#6B3218', h: '#D98850', t: '#E3B778', p: '#FFF3B0', y: '#F7C948', o: '#B5761A',
    g: '#2ECC71', e: '#1B8A4A', c: '#5CE1E6', u: '#3498DB', v: '#20659A',
    r: '#E74C3C', m: '#9C2B20', f: '#FF4DFF', x: '#8E3CC4'
};

const rarities = [
    { name: 'Common', class: 'common', weight: 50, color: '#FFFFFF', items: [
        { name: 'Moneda de Cobre', icon: '...... ...hhh ..hbbb .hbhhh .hbhhb .hbhhb .hbhhb .hbhhb .hbhhh ..hbbb ...hhh ......' },
        { name: 'Piedra Lisa', icon: '............ ............ ....aaaa.... ..aaaaaaaa.. .aawwaaaaaa. .awwaaaaaaz. aaaaaaaaaazz aaaaaaaaaazz zaaaaaaaazzz .zzzzzzzzzz. ............ ............' },
        { name: 'Rama Vieja', icon: '.........gg. ........bgg. ..gg...bb... ..ggb..bn... ....bbbb.... .....bbn.... ....bbn..... ...bbnbb.... ..bbn..bgg.. .bbn....gg.. bbn......... .n..........' },
        { name: 'Pergamino Roto', icon: '.tttttttttt. tppppppppptt .tppppppppt. .tpnnnnnnpt. .tppppppppt. .tpnnnnpppt. .tppppppp... .tpnnnpp.... .tppppppt... .tpppp.pt... .tt.tt..t... ............' },
        { name: 'Hueso Viejo', icon: '........ww.. .......wwww. .......wwwww ........wwww .......wwws. ......www... .....wws.... ....wws..... .wwwws...... wwwws....... wwwww....... .wwws.......' },
        { name: 'Bota Rota', icon: '...bbbbb.... ...nnnnn.... ...bbbbb.... ...bbbbn.... ...bbbbn.... ...bbkbn.... ...bbbbbb... ..bbbbbbbbb. ..bbbbbkbbbb ..bbbbbbbbbb ..nnnnnnnnnn ..nn....nnn.' },
        { name: 'Seta Gris', icon: '...... ....aa ..aaaa .aawaa .awwaa aaaaaw aaaaaw .zzzzz ...ttt ...ttt ...ttt ....tt' },
        { name: 'Llave Torcida', icon: '..aaaa...... .aa..aa..... .a....a..... .aa..aa..... ..aaaa...... ...aa....... ...az....... ....az...... ....aaaz.... .....az..... .....aaaa... ......aa....' }
    ] },
    { name: 'Uncommon', class: 'uncommon', weight: 30, color: '#2ECC71', items: [
        { name: 'Poción Verde', icon: '....bb ....bb ....ss ....sw ....ss ...sgg ..sggg .sgggg .sgwgg .seggg ..seee ...sss' },
        { name: 'Daga Oxidada', icon: '..........sh .........sah ........sah. .......sah.. ......hah... .....sah.... .nn.sah..... ..nnah...... ...nn....... ..bbnn...... .bb..n...... bb..........' },
        { name: 'Anillo Simple', icon: '...... ....ss ....ww ...yyy ..yy.. .yy... .yo... .yo... .yy... ..yy.. ...yyo ....oo' },
        { name: 'Gema Pequeña', icon: '...... ...... ...ggg ..gwgg .ggwgg .eeeee ..eggg ..eegg ...egg ....eg .....e ......' },
        { name: 'Trébol Fresco', icon: '..gg.. .gggg. .ggggg .ggggg ..gggg .ggggg gggggg gggggg .gggg. ..gg.e .....e ....ee' },
        { name: 'Escudo de Madera', icon: '.sssss .sbbnb .sbbnb .sbbny .sbbyy .sbbyy .sbbny .sbbnb ..sbnb ...sbb ....ss ......' },
        { name: 'Brújula', icon: '....yy ..yyww .ywwww .ywwwr ywwwwr ywwwrr ywwwdd ywwwwd .ywwwd .ywwww ..yyww ....yy' },
        { name: 'Farol', icon: '....zz ...z.. ...zzz ..zzzz ..zoyy ..zoyp ..zypp ..zypp ..zoyp ..zzzz .zzzzz ......' }
    ] },
    { name: 'Rare', class: 'rare', weight: 15, color: '#00CED1', items: [
        { name: 'Espada Mágica', icon: '..........wc .........wcu ........wcu. .......wcu.. ......wcu... .....wcu.... .y..wcu..... .yywcu...... ..yyu....... ..byyy...... .bb..y...... yb..........' },
        { name: 'Escudo Brillante', icon: 'yyyyyy yccccw yccccw yccwww yccwww yccccw yucccw yucccw .yuccw ..yucw ...yuu ....yy' },
        { name: 'Cristal Azul', icon: '.....ww..... ....wuuv.... ....wuuv.... ....wuuv.w.. .w..wuuvwuv. wuv.wuuvwuv. wuv.wuuvwuv. wuvvwuuvwuv. wuuvwuuvuuv. .uuvuuuvuv.. ..zzzzzzzz.. ............' },
        { name: 'Amuleto Antiguo', icon: '.yy... .y.... .y.... ..y... ...y.. ....yy ...yyy ..yycc ..ycwc ..yycc ...yyy ....yy' },
        { name: 'Libro de Hechizos', icon: '.uuuuuuuuuu. .vuuuuuuuuu. .vuuuyyuuuu. .vuuyuuyuuu. .vuyuwwuyuu. .vuyuwwuyuu. .vuuyuuyuuu. .vuuuyyuuuu. .vuuuuuuuuu. .vwwwwwwwwu. .vvvvvvvvvv. ............' },
        { name: 'Reloj de Arena', icon: '.yyyyy .ooooo ..swww ..swyy ..swyy ...swy ....sy ...swy ..swwy ..swyy .yyyyy .ooooo' },
        { name: 'Varita Estelar', icon: '........y... ........y... .......ypy.. .....yyppyyy ......yppyy. .......ypy.. ......byyyy. .....bn..... ....bn...... ...bn....... ..bn........ .bn.........' },
        { name: 'Casco de Plata', icon: '.....r ....rr ...sss ..swss .swsss .sssss .ddddd .skkks .sskks .sss.s .sss.. ..ss..' }
    ] },
    { name: 'Epic', class: 'epic', weight: 4, color: '#FF4DFF', items: [
        { name: 'Corona Encantada', icon: '...... .....f .....y y...yy yy..yy yyy.yy yyyyyy yyyyyy yyfyyc yyyyyy oooooo ......' },
        { name: 'Armadura Legendaria', icon: '.yy... yyyy.. yxxyyy xxxxyx xxxxxx .yxxxf ..xxxf ..xxxx ..yxxx ..yyyy ..xxxx ..xx..' },
        { name: 'Orbe de Poder', icon: '...fff ..fxxx .fxxxx .fxwxx fxwxxf fxxxff fxxxff .fxxxf .fxxxx ..yyyy .yyooo .yyyyy' },
        { name: 'Cetro Real', icon: '.......yyy.. ......yfffy. ......yfwfy. ......yfffy. .......yyy.. ......yy.... .....yo..... ....yo...... ...yo....... ..yo........ .yy......... .y..........' },
        { name: 'Hacha del Trueno', icon: '.....y .ss..b sss.sb sssssb ssfssb sfffsb ssfssb sss.sb .ss..b .....b .....b .....y' },
        { name: 'Ojo del Vacío', icon: '...... ...... ...xxx ..xwww .xwwff xwwfff xwwffk .xwwff ..xwww ...xxx .x..x. ......' },
        { name: 'Corazón de Cristal', icon: '...... ..ff.. .fwff. fwwfff fwffff ffffff xfffff .xffff ..xfff ...xff ....xf .....x' },
        { name: 'Máscara Maldita', icon: 'yy.... .yy... .xxxxx xxxxxx xxxxxf xkkxxf xkrkxx xxkkxx xxxxxx .xwkwk .xkwkw ..xxxx' }
    ] },
    { name: 'Legendary', class: 'legendary', weight: 1, color: '#FFD700', items: [
        { name: 'Excalibur', icon: '.....w ....sw ....sw ....sw ....sw ....sw ....sw .yyyyy .y..yr .....b .....b ....yy' },
        { name: 'Grial Sagrado', icon: '.ppppp .yyyyy .yyyrr .yyyrr .oyyyy ..oyyy ...oyy .....y .....y ....yy ...yyy ..oooo' },
        { name: 'Piedra Filosofal', icon: '.....y .y.... ...rrr ..rwrr .rwwrr .rwrrr .rrrrr .mrrrr ..mrrr ...mmm .y.... .....y' },
        { name: 'Dragón Bebé', icon: '..gg........ .gggg.....g. ggkggg...gg. gggggg..gge. .rrggg.gge.. ...gggggge.. ...pgggggg.. ..ppggggggg. ..ppggggg.gg ..ppgggg...g ...gg.gg.... ..ggg.ggg...' },
        { name: 'Huevo de Fénix', icon: '....oo ...ryy ..rryy ..ryyr .rryrr .ryyrr .yyryy .rryyr .rrryy .mrrrr ..mrrr ...mmm' },
        { name: 'Rayo Celestial', icon: '......yyyy.. .....yyyy... ....ypyy.... ...ypyy..... ..ypyyyyy... ..yyyyyy.... .....ypy.... ....ypy..... ....yy...... ...yy....... ...y........ ..y.........' },
        { name: 'Estrella Caída', icon: '.....y .....y ....yp ....yp yyyypp .yyppp ..yppp ..yypp .yyypp .yyy.y .yy... .y....' },
        { name: 'Lluvia Eterna', icon: '.....c .....c ....cc ....cu ...cuu ..cuuu ..cwuu .cwuuu .cwuuu .cuuuu ..cuuu ...ccc' }
    ] }
];

function itemIcon(item) {
    let pixels = '';
    item.icon.split(' ').forEach((row, y) => {
        const line = row.length === 6 ? row + [...row].reverse().join('') : row;
        [...line].forEach((color, x) => {
            if (color !== '.') pixels += `<path fill="${palette[color]}" d="M${x} ${y}h1v1h-1z"/>`;
        });
    });
    return `<svg class="item-icon" viewBox="0 0 12 12" aria-hidden="true">${pixels}</svg>`;
}

// ---------------------------------------------------------------- Estado
let gameState = {
    tickets: 0,
    streak: 0,
    collection: {
        common: 0,
        uncommon: 0,
        rare: 0,
        epic: 0,
        legendary: 0
    },
    items: {}, // nombre del item -> cantidad
    deck: [],
    playerHand: [],
    dealerHand: [],
    gameOver: false,
    muted: false
};

// El progreso se guarda en el navegador (GitHub Pages no tiene servidor)
const SAVE_KEY = 'rainchest-save';

function saveGame() {
    const { tickets, streak, collection, items, muted } = gameState;
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify({ tickets, streak, collection, items, muted }));
    } catch { /* almacenamiento bloqueado: se juega sin guardar */ }
}

function loadGame() {
    try {
        const saved = JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
        Object.assign(gameState, saved, { collection: { ...gameState.collection, ...saved.collection } });
    } catch { /* partida guardada ilegible: se empieza de cero */ }
}

const $ = id => document.getElementById(id);

// Al cambiar de pantalla o de mano se cancelan los temporizadores pendientes,
// para que una mano abandonada no decida la siguiente.
let timers = [];

function later(fn, ms) {
    timers.push(setTimeout(fn, ms));
}

function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
}

// ---------------------------------------------------------------- Sonido
let audio;

function tone(freq, at = 0, length = 0.1, { type = 'square', volume = 0.06, slideTo } = {}) {
    if (gameState.muted) return;
    try {
        audio = audio || new AudioContext();
        if (audio.state === 'suspended') audio.resume();
        const start = audio.currentTime + at;
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + length);
        gain.gain.setValueAtTime(volume, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
        osc.connect(gain).connect(audio.destination);
        osc.start(start);
        osc.stop(start + length);
    } catch { /* sin audio disponible */ }
}

const sounds = {
    card: () => tone(320, 0, 0.05, { slideTo: 180 }),
    win: () => {
        [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.09, 0.16));
        [262, 330, 392, 523].forEach((f, i) => tone(f, i * 0.16, 0.25, { type: 'triangle', volume: 0.14 }));
    },
    ticket: () => [988, 1319].forEach((f, i) => tone(f, i * 0.08, 0.25)),
    lose: () => [392, 370, 330].forEach((f, i) => tone(f, i * 0.13, 0.16)),
    draw: () => [440, 440].forEach((f, i) => tone(f, i * 0.14, 0.1)),
    tick: () => tone(660, 0, 0.05, { volume: 0.03 }),
    charge: tier => {
        tone(130 * 1.35 ** tier, 0, 0.36, { slideTo: 260 * 1.35 ** tier });
        tone(60, 0, 0.36, { type: 'sawtooth', volume: 0.08, slideTo: 90 });
    },
    open: () => tone(90, 0, 0.5, { type: 'sawtooth', volume: 0.14, slideTo: 30 }),
    reward: tier => {
        const notes = [523, 659, 784, 1047, 1319, 1568, 2093];
        notes.slice(0, 3 + tier).forEach((f, i) => {
            tone(f, i * 0.08, 0.3);
            tone(f / 2, i * 0.08, 0.3, { type: 'triangle', volume: 0.12 });
        });
    }
};

function toggleSound() {
    gameState.muted = !gameState.muted;
    updateSoundButton();
    saveGame();
    sounds.ticket();
}

function updateSoundButton() {
    $('soundBtn').textContent = gameState.muted ? 'Sound off' : 'Sound on';
}

// ---------------------------------------------------------------- Efectos
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const FX_PIXEL = 4;
let particles = [];
let lastFrame = 0;

// Explosión de confeti pixelado desde el punto (x, y), en fracciones de pantalla
function createParticles(count, colors, x = 0.5, y = 0.5, power = 1) {
    if (reducedMotion.matches) return;
    const canvas = $('fx');
    if (!particles.length) requestAnimationFrame(drawParticles);
    canvas.width = Math.ceil(innerWidth / FX_PIXEL);
    canvas.height = Math.ceil(innerHeight / FX_PIXEL);

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.4 + Math.random() * 2.6) * power;
        particles.push({
            x: canvas.width * x,
            y: canvas.height * y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.6 * power,
            size: 1 + Math.floor(Math.random() * 3),
            life: 60 + Math.random() * 60,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function drawParticles(now) {
    const canvas = $('fx');
    const ctx = canvas.getContext('2d');
    const step = Math.min((now - lastFrame) / 16.7, 3); // misma velocidad a 60 o 144 Hz
    lastFrame = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter(p => p.life > 0 && p.y < canvas.height + 4);
    particles.forEach(p => {
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.vx *= 0.985 ** step;
        p.vy += 0.06 * step;
        p.life -= step;
        if (p.life < 20 && Math.floor(p.life / 3) % 2) return; // parpadeo final
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    });

    if (particles.length) requestAnimationFrame(drawParticles);
}

// Reinicia una animación CSS aunque el elemento ya tenga la clase
function playEffect(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
}

function impact(strong) {
    playEffect($('flash'), 'play');
    $('app').classList.remove('shake', 'shake-strong');
    playEffect($('app'), strong ? 'shake-strong' : 'shake');
}

// ---------------------------------------------------------------- Navegación
function showScreen(screenName) {
    clearTimers();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $(screenName).classList.add('active');

    if (screenName === 'bet') {
        startNewGame();
    } else if (screenName === 'chest') {
        updateChestUI();
    } else if (screenName === 'collection') {
        updateCollectionUI();
    }
}

// ---------------------------------------------------------------- Blackjack
// Sprite (definido en index.html) de cada palo
const suitSprites = { '♠️': 'spade', '♥️': 'heart', '♦️': 'diamond', '♣️': 'club' };

function sprite(name, className) {
    return `<svg class="${className}" aria-hidden="true"><use href="#${name}"/></svg>`;
}

function createDeck() {
    const suits = ['♠️', '♥️', '♦️', '♣️'];
    const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const deck = [];

    for (let suit of suits) {
        for (let value of values) {
            deck.push({ suit, value });
        }
    }

    return deck.sort(() => Math.random() - 0.5);
}

function getCardValue(card) {
    if (card.value === 'A') return 11;
    if (['J', 'Q', 'K'].includes(card.value)) return 10;
    return parseInt(card.value);
}

function calculateScore(hand) {
    let score = 0;
    let aces = 0;

    for (let card of hand) {
        score += getCardValue(card);
        if (card.value === 'A') aces++;
    }

    while (score > 21 && aces > 0) {
        score -= 10;
        aces--;
    }

    return score;
}

function createCardElement(card, hidden = false) {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';

    if (hidden) {
        cardEl.classList.add('back');
    } else {
        const color = (card.suit === '♥️' || card.suit === '♦️') ? 'red' : 'black';
        cardEl.classList.add(color);
        cardEl.innerHTML = `
            <div class="card-value">${card.value}</div>
            ${sprite(suitSprites[card.suit], 'card-suit')}
        `;
    }

    return cardEl;
}

function dealCard(areaId, card, hidden = false) {
    $(areaId).appendChild(createCardElement(card, hidden));
    sounds.card();
}

function setControls(enabled) {
    $('hitBtn').disabled = !enabled;
    $('standBtn').disabled = !enabled;
}

function startNewGame() {
    clearTimers();
    gameState.deck = createDeck();
    gameState.playerHand = [gameState.deck.pop(), gameState.deck.pop()];
    gameState.dealerHand = [gameState.deck.pop(), gameState.deck.pop()];
    gameState.gameOver = false;

    $('dealerCards').innerHTML = '';
    $('playerCards').innerHTML = '';
    $('resultOverlay').classList.remove('show');
    setControls(false); // hasta que las cartas del jugador estén en la mesa

    later(() => {
        dealCard('dealerCards', gameState.dealerHand[0]);
        dealCard('dealerCards', gameState.dealerHand[1], true);
    }, 100);

    later(() => {
        gameState.playerHand.forEach(card => dealCard('playerCards', card));
        setControls(true);
    }, 400);

    if (calculateScore(gameState.playerHand) === 21) {
        later(stand, 800);
    }
}

function hit() {
    if (gameState.gameOver) return;

    const card = gameState.deck.pop();
    gameState.playerHand.push(card);
    dealCard('playerCards', card);

    const score = calculateScore(gameState.playerHand);
    if (score > 21) {
        endGame('lose');
    } else if (score === 21) {
        stand();
    }
}

function stand() {
    if (gameState.gameOver) return;
    gameState.gameOver = true;
    setControls(false);

    // Reveal dealer's hidden card
    $('dealerCards').innerHTML = '';
    gameState.dealerHand.forEach(card => dealCard('dealerCards', card));

    dealerTurn();
}

function dealerTurn() {
    if (calculateScore(gameState.dealerHand) >= 17) {
        later(determineWinner, 500);
        return;
    }
    later(() => {
        const card = gameState.deck.pop();
        gameState.dealerHand.push(card);
        dealCard('dealerCards', card);
        dealerTurn();
    }, 800);
}

function determineWinner() {
    const playerScore = calculateScore(gameState.playerHand);
    const dealerScore = calculateScore(gameState.dealerHand);

    if (dealerScore > 21 || playerScore > dealerScore) {
        endGame('win');
    } else if (playerScore === dealerScore) {
        endGame('draw');
    } else {
        endGame('lose');
    }
}

function endGame(result) {
    gameState.gameOver = true;
    setControls(false);

    if (result === 'win') {
        gameState.tickets++;
        gameState.streak++;
    } else if (result === 'lose') {
        gameState.streak = 0;
    }
    saveGame();

    // Un instante para ver la última carta antes del resultado
    later(() => showResult(result), 450);
}

function resultDetail(result) {
    const player = calculateScore(gameState.playerHand);
    const dealer = calculateScore(gameState.dealerHand);

    if (result === 'draw') return `Both on ${player}. Settle it!`;
    if (result === 'win') return dealer > 21 ? `Dealer busts with ${dealer}` : `${player} beats ${dealer}`;
    if (player > 21) return player - 21 <= 2 ? `So close! Only ${player - 21} over` : `Bust with ${player}`;
    return dealer - player <= 2 ? `So close! ${player} against ${dealer}` : `${player} against ${dealer}`;
}

function showResult(result) {
    $('resultOverlay').className = 'overlay result-overlay show ' + result;
    $('resultTitle').textContent = result.toUpperCase();
    $('resultDetail').textContent = resultDetail(result);
    $('resultStreak').textContent = gameState.streak > 1 ? `${gameState.streak} wins in a row!` : '';

    const main = $('resultMain');
    const other = $('resultOther');

    if (result === 'win') {
        $('resultPrize').textContent = '+1 ticket';
        main.textContent = 'Open chest';
        main.onclick = () => showScreen('chest');
        other.textContent = 'Next hand';
        other.onclick = startNewGame;

        // Cada victoria seguida lanza más confeti
        const confetti = ['#2ECC71', '#F7C948', '#FFF3B0', '#F4F4FF'];
        const extra = Math.min(gameState.streak, 5) * 30;
        impact(gameState.streak > 2);
        sounds.win();
        createParticles(140 + extra, confetti, 0.5, 0.45, 1.2);
        later(() => createParticles(70 + extra, confetti, 0.15, 0.6), 350);
        later(() => createParticles(70 + extra, confetti, 0.85, 0.6), 600);
        later(sounds.ticket, 800);
    } else {
        $('resultPrize').textContent = result === 'lose' ? 'One win opens a chest' : '';
        main.onclick = startNewGame;
        other.textContent = 'Menu';
        other.onclick = () => showScreen('menu');
        sounds[result]();
        rematchCountdown(5);
    }
    main.focus({ preventScroll: true });
}

// Tras perder o empatar, la siguiente mano se reparte sola
function rematchCountdown(seconds) {
    if (seconds === 0) {
        startNewGame();
        return;
    }
    $('resultMain').textContent = `Play again (${seconds})`;
    if (seconds <= 3) sounds.tick();
    // En pausa si la pestaña no está a la vista
    later(() => rematchCountdown(document.hidden ? seconds : seconds - 1), 1000);
}

// ---------------------------------------------------------------- Cofre
function updateChestUI() {
    $('ticketDisplay').textContent = gameState.tickets;
    $('openChestBtn').disabled = gameState.tickets === 0;
    $('chestBox').classList.remove('opening', 'charging');
    $('chestStage').className = 'chest-stage';
    $('rewardCard').classList.remove('show');
}

function openChest() {
    if (gameState.tickets === 0) return;
    clearTimers();
    updateChestUI();

    // El premio se decide y se guarda ya; lo que sigue es espectáculo
    const reward = getRandomReward();
    const tier = rarities.findIndex(r => r.class === reward.class);
    gameState.tickets--;
    gameState.collection[reward.class]++;
    gameState.items[reward.item.name] = (gameState.items[reward.item.name] || 0) + 1;
    saveGame();

    $('ticketDisplay').textContent = gameState.tickets;
    $('openChestBtn').disabled = true;
    $('chestBox').classList.add('charging');
    chargeChest(0, tier, reward);
}

// La luz sube de rareza paso a paso: cuanto más dura, mejor es el premio
function chargeChest(step, tier, reward) {
    const rarity = rarities[step];
    $('chestStage').className = 'chest-stage lit ' + rarity.class;
    $('chestStage').style.setProperty('--step', step + 1);
    sounds.charge(step);
    createParticles(12 + step * 10, [rarity.color], 0.5, 0.6, 0.7 + step * 0.1);

    later(() => {
        if (step < tier) {
            chargeChest(step + 1, tier, reward);
            return;
        }
        $('chestBox').classList.remove('charging');
        $('chestBox').classList.add('opening');
        $('chestStage').classList.add('burst');
        impact(tier >= 3);
        sounds.open();
        createParticles(100 + tier * 60, [rarity.color, '#F7C948', '#F4F4FF'], 0.5, 0.6, 1.1 + tier * 0.15);
        later(() => showReward(reward, tier), 600);
    }, 420 + step * 60);
}

function getRandomReward() {
    const totalWeight = rarities.reduce((sum, r) => sum + r.weight, 0);
    let random = Math.random() * totalWeight;

    for (let rarity of rarities) {
        random -= rarity.weight;
        if (random <= 0) {
            const item = rarity.items[Math.floor(Math.random() * rarity.items.length)];
            return { ...rarity, item };
        }
    }

    return { ...rarities[0], item: rarities[0].items[0] };
}

function showReward(reward, tier) {
    const count = gameState.items[reward.item.name];
    $('rewardCard').className = 'overlay reward-overlay show ' + reward.class;
    $('rewardRarity').textContent = reward.name;
    $('rewardIcon').innerHTML = itemIcon(reward.item);
    $('rewardItem').textContent = reward.item.name;
    $('rewardCount').textContent = count === 1 ? 'New!' : `You have ${count}`;

    const again = $('rewardAgain');
    if (gameState.tickets > 0) {
        again.textContent = `Open another (${gameState.tickets})`;
        again.onclick = openChest;
    } else {
        again.textContent = 'Win a ticket';
        again.onclick = () => showScreen('bet');
    }
    again.focus({ preventScroll: true });

    sounds.reward(tier);
    const confetti = [reward.color, '#F7C948', '#F4F4FF'];
    createParticles(80 + tier * 50, confetti, 0.5, 0.45, 1 + tier * 0.15);
    for (let i = 1; i <= tier; i++) {
        later(() => createParticles(50, confetti, i % 2 ? 0.15 : 0.85, 0.3 + Math.random() * 0.4), i * 350);
    }
}

function closeReward() {
    clearTimers();
    updateChestUI();
}

// ---------------------------------------------------------------- Colección
function updateCollectionUI() {
    $('collectionTickets').textContent = gameState.tickets;
    const grid = $('collectionGrid');
    grid.innerHTML = '';

    rarities.forEach(rarity => {
        const row = document.createElement('div');
        row.className = 'collection-item ' + rarity.class;
        const slots = rarity.items.map(item => {
            const count = gameState.items[item.name] || 0;
            const label = count ? `${item.name} x${count}` : 'Not found yet';
            return `<li class="slot ${count ? '' : 'missing'}" title="${label}" aria-label="${label}">
                ${itemIcon(item)}${count > 1 ? `<span class="slot-count">${count}</span>` : ''}
            </li>`;
        }).join('');
        row.innerHTML = `
            <div class="collection-rarity">${rarity.name}</div>
            <div class="collection-count">${gameState.collection[rarity.class]}</div>
            <ul class="slots">${slots}</ul>
        `;
        grid.appendChild(row);
    });
}

loadGame();
updateSoundButton();
