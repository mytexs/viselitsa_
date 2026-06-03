
const wordsDB = {
    animals: [
        "ТИГР", "СЛОН", "ЖИРАФ", "КЕНГУРУ", "ПАНТЕРА", "ЗЕБРА", "ЛЕВ",
        "ГЕПАРД", "НОСОРОГ", "БЕГЕМОТ", "КРОКОДИЛ", "ДЕЛЬФИН", "ОСЬМИНОГ",
        "ПИНГВИН", "ФЛАМИНГО", "ЛЕОПАРД", "ГОРИЛЛА", "ШИМПАНЗЕ", "ОРАНГУТАН",
        "КОАЛА", "ВЕРБЛЮД", "ЛАМАНТИН", "МУРАВЬЕД", "ДИКОБРАЗ", "БУЙВОЛ",
        "ГАЗЕЛЬ", "ШАКАЛ", "БАРСУК", "ВЫДРА", "ГОРНОСТАЙ", "ЛЕМУР",
        "ПУМА", "РЫСЬ", "ЯГУАР", "БИЗОН", "ЛАСКА", "НОРКА",
        "ОПОССУМ", "БРОНЕНОСЕЦ", "ТАПИР", "ВАРАН", "ИГУАНА", "АНАКОНДА",
        "КОБРА", "ПИТОН", "СКОРПИОН", "ТАРАНТУЛ", "МЕДУЗА", "АКУЛА",
        "СКАТ", "ОСЁТР", "ФОРЕЛЬ", "ЛОСОСЬ", "КАРП", "ЩУКА",
        "СОМ", "УГОРЬ", "КАЛЬМАР", "КРЕВЕТКА", "ОМАР", "КРАБ",
        "МОРЖ", "ТЮЛЕНЬ", "КОТИК", "ВОЛК", "ЛИСА", "ЗАЯЦ",
        "БЕЛКА", "ЁЖ", "КРОТ", "БОБР", "ВЫХУХОЛЬ", "СУРОК",
        "СУСЛИК", "ХОМЯК", "МЫШЬ", "КРЫСА", "ЕНОТ", "СКУНС",
        "ЛОСЬ", "ОЛЕНЬ", "КАБАН", "ЗУБР", "ТУР", "СЕРНА",
        "КОСУЛЯ", "ЛАНЬ", "МАРАЛ", "ИЗЮБР", "КАБАРГА", "ДЗЕРЕН"
    ],
    space: [
        "ЗЕМЛЯ", "СПУТНИК", "ТЕЛЕСКОП", "ГАЛАКТИКА", "КОСМОНАВТ", "РАКЕТА", "ЛУНА",
        "МАРС", "ВЕНЕРА", "ЮПИТЕР", "САТУРН", "МЕРКУРИЙ", "НЕПТУН",
        "УРАН", "ПЛУТОН", "АСТЕРОИД", "КОМЕТА", "МЕТЕОРИТ", "СОЗВЕЗДИЕ",
        "ТУМАННОСТЬ", "ОРБИТА", "НЕВЕСОМОСТЬ", "СКАФАНДР", "СТАНЦИЯ",
        "ШАТТЛ", "ЗОНД", "ЛУНОХОД", "МАРСОХОД", "ТЕЛЕМЕТРИЯ",
        "ГРАВИТАЦИЯ", "ВАКУУМ", "АТМОСФЕРА", "ИОНОСФЕРА", "СТРАТОСФЕРА",
        "ЭКЗОПЛАНЕТА", "КВАЗАР", "ПУЛЬСАР", "ГОРИЗОНТ", "БЕТЕЛЬГЕЙЗЕ",
        "СИРИУС", "АЛЬДЕБАРАН", "КАССИОПЕЯ", "АНДРОМЕДА", "ВОСТОК",
        "СОЮЗ", "АПОЛЛОН", "ДЖЕМИНИ", "МЕРКУРИЙ", "ВОЯДЖЕР",
        "ХАББЛ", "ТЕЛЕСКОП", "ОБСЕРВАТОРИЯ", "КОСМОДРОМ", "БАЙКОНУР",
        "МОДУЛЬ", "СТЫКОВКА", "ПЕРЕГРУЗКА", "ИНЖЕКТОР", "СОПЛО",
        "ГОРЕНИЕ", "ТОПЛИВО", "ОКИСЛИТЕЛЬ", "КЕРОСИН", "ВОДОРОД",
        "ГЕЛИЙ", "ПЛАЗМА", "РАДИАЦИЯ", "МАГНИТОСФЕРА", "КРИОГЕНИКА",
        "КОЛОНИЗАЦИЯ", "ТЕРРАФОРМИНГ", "КУПОЛ", "ШЛЮЗ", "ДЕКОМПРЕССИЯ"
    ],
    it: [
        "ПРОЦЕССОР", "АЛГОРИТМ", "ДЕБАГГЕР", "ФРОНТЕНД", "РЕПОЗИТОРИЙ", "КОМПИЛЯТОР", "ПИКСЕЛЬ",
        "МОНИТОР", "КЛАВИАТУРА", "ПРИНТЕР", "СКАНЕР", "РОУТЕР", "СЕРВЕР",
        "БРАУЗЕР", "ДОМЕН", "ХОСТИНГ", "ПРОВАЙДЕР", "ИНТЕРФЕЙС", "ДРАЙВЕР",
        "ВИНЧЕСТЕР", "ДИСКОВОД", "ФЛЕШКА", "КАРТРИДЖ", "КУЛЕР", "БЛОК",
        "МАТРИЦА", "ТРАНЗИСТОР", "РЕЗИСТОР", "КОНДЕНСАТОР", "ДИОД", "МИКРОСХЕМА",
        "КОНТРОЛЛЕР", "ШИНА", "ПОРТ", "РАЗЪЁМ", "КОННЕКТОР", "АДАПТЕР",
        "МОДЕМ", "КОММУТАТОР", "КОНЦЕНТРАТОР", "МАРШРУТИЗАТОР", "ШЛЮЗ",
        "БИТ", "БАЙТ", "КИЛОБАЙТ", "МЕГАБАЙТ", "ГИГАБАЙТ", "ТЕРАБАЙТ",
        "ВИДЕОКАРТА", "ЗВУКОВАЯ", "СЕТЕВАЯ", "МАТЕРИНСКАЯ", "ОПЕРАТИВНАЯ",
        "ПАМЯТЬ", "КЭШ", "РЕГИСТР", "СТЕК", "ОЧЕРЕДЬ", "МАССИВ",
        "ПЕРЕМЕННАЯ", "ФУНКЦИЯ", "МЕТОД", "КЛАСС", "ОБЪЕКТ", "МОДУЛЬ",
        "БИБЛИОТЕКА", "ФРЕЙМВОРК", "ДВИЖОК", "ПЛАТФОРМА", "ОПЕРАЦИОНКА",
        "ВИНДОУС", "ЛИНУКС", "МАКОСЬ", "АНДРОИД", "АЙОС", "УБУНТУ",
        "ФЕДОРА", "ДЕБИАН", "ГЕНТУ", "АРЧ", "ЦЕНТОС", "ОПЕНСЬЮЗ",
        "БАЗА", "ТАБЛИЦА", "ЗАПРОС", "ИНДЕКС", "КЛЮЧ", "СВЯЗЬ",
        "ПОДКЛЮЧЕНИЕ", "ДРАЙВЕР", "УТИЛИТА", "ТЕРМИНАЛ", "КОНСОЛЬ", "ШЕЛЛ",
        "БЭКАП", "РЕСТАВРАЦИЯ", "ШИФРОВАНИЕ", "ДЕШИФРОВКА", "ТОКЕН", "ПАРОЛЬ",
        "ЛОГИН", "АККАУНТ", "ПРОФАЙЛ", "СЕССИЯ", "КУКИ", "КЭШИРОВАНИЕ"
    ],
    movies: [
        "ИНЦЕПЦИЯ", "МАТРИЦА", "АВАТАР", "ТЕРМИНАТОР", "ГЛАДИАТОР", "ДЖОКЕР", "ТИТАНИК",
        "ИНТЕРСТЕЛЛАР", "ГРАВИТАЦИЯ", "МАРСИАНИН", "АПОЛЛОН", "АРМАГЕДДОН",
        "ВЛАСТЕЛИН", "ХОББИТ", "ПОТТЕР", "ГАРРИ", "ФРОДО", "ГЭНДАЛЬФ",
        "СУПЕРМЕН", "БЭТМЕН", "ЖЕЛЕЗНЫЙ", "ТОР", "ЛОКИ", "ТАНОС",
        "МСТИТЕЛИ", "СТРАЖИ", "ГАЛАКТИКИ", "ЗВЁЗДНЫЕ", "ВОЙНЫ", "ДЖЕДАИ",
        "СИТХИ", "ИМПЕРИЯ", "ПОВСТАНЦЫ", "ЭНДОР", "ТАТУИН", "КОРУСКАНТ",
        "ФОРСАЖ", "ТРАНСФОРМЕРЫ", "ГОДЗИЛЛА", "КОНГ", "ПАРК", "ЮРСКИЙ",
        "ДИНОЗАВРЫ", "ТИРАНОЗАВР", "ВЕЛОЦИРАПТОР", "ТРИЦЕРАТОПС", "ПТЕРОДАКТИЛЬ",
        "ЧУЖОЙ", "ХИЩНИК", "ТЕРМИНАТОР", "РОБОКОП", "КИБОРГ", "АНДРОИД",
        "БЛЕЙДРАННЕР", "ДЮНА", "ПЕСЧАНЫЙ", "ЧЕРВЬ", "АРРАКИС", "СПАЙС",
        "ВАКАНДА", "ВАЛЛИ", "ЕВА", "МУЛАН", "АЛАДДИН", "ЖАСМИН",
        "СИМБА", "МУФАСА", "ШРАМ", "ТИМОН", "ПУМБА", "НАЛА",
        "ЗОЛУШКА", "БЕЛЛЬ", "АРИЭЛЬ", "РАПУНЦЕЛЬ", "МЕРИДА", "МОАНА",
        "ЭЛЬЗА", "АННА", "ОЛАФ", "КРИСТОФ", "СВЕН", "ХАНС",
        "ШЕРЛОК", "ВАТСОН", "МОРИАРТИ", "ДРАКУЛА", "ФРАНКЕНШТЕЙН", "МОНСТР",
        "МУМИЯ", "ПРИВИДЕНИЕ", "ОХОТНИКИ", "ЛАВКРАФТ", "ТЕМНОТА", "КОШМАР",
        "АМИНЬ", "ИЗГОЙ", "ОСТРОВ", "ПЯТНИЦА", "РОБИНЗОН", "КРУЗО",
        "ПИРАТЫ", "ДЖЕК", "ВОРОБЕЙ", "УИЛЛ", "ТЁРНЕР", "БАРБОССА",
        "КОМАНДА", "БРИГ", "ФЛИБУСТЬЕР", "ГАЛЕОН", "СОКРОВИЩА", "КАРИБЫ"
    ]
};


let currentCategory = "animals";
let secretWord = "";
let guessed = new Set();
let mistakes = 0;
let maxMistakes = 6;
let hintUsed = false;
let gameActive = true;
let wins = 0, losses = 0;




const canvas = document.getElementById('hangmanCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const wordDisplayDiv = document.getElementById('wordDisplay');
const keyboardDiv = document.getElementById('keyboardContainer');
const wrongCounterSpan = document.getElementById('wrongCounter');
const gameMessageDiv = document.getElementById('gameMessage');
const categorySelect = document.getElementById('categorySelect');


function animateCounter(element, targetValue) {
    if (!element) return;
    const duration = 800;
    const stepTime = 20;
    let steps = duration / stepTime;
    let increment = targetValue / steps;
    let current = 0;
    
    element.style.animation = 'none';
    element.offsetHeight;
    element.style.animation = 'countPop 0.6s ease forwards';
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
            element.innerText = targetValue;
            clearInterval(timer);
        } else {
            element.innerText = Math.floor(current);
        }
    }, stepTime);
}

function loadStats() {
    wins = parseInt(localStorage.getItem('hangmanWins')) || 0;
    losses = parseInt(localStorage.getItem('hangmanLosses')) || 0;
    
    const winsElement = document.getElementById('statWins');
    const lossesElement = document.getElementById('statLosses');
    
    if (winsElement) {
        winsElement.innerText = wins;
        setTimeout(() => animateCounter(winsElement, wins), 200);
    }
    if (lossesElement) {
        lossesElement.innerText = losses;
        setTimeout(() => animateCounter(lossesElement, losses), 300);
    }
}

function saveStats() {
    localStorage.setItem('hangmanWins', wins);
    localStorage.setItem('hangmanLosses', losses);
    
    const winsElement = document.getElementById('statWins');
    const lossesElement = document.getElementById('statLosses');
    
    if (winsElement) {
        const oldWins = parseInt(winsElement.innerText) || 0;
        if (oldWins !== wins) animateCounter(winsElement, wins);
        else winsElement.innerText = wins;
    }
    if (lossesElement) {
        const oldLosses = parseInt(lossesElement.innerText) || 0;
        if (oldLosses !== losses) animateCounter(lossesElement, losses);
        else lossesElement.innerText = losses;
    }
}

function addWin() { wins++; saveStats(); }
function addLoss() { losses++; saveStats(); }
function resetStats() { wins = 0; losses = 0; saveStats(); alert('📊 Статистика успешно сброшена!'); }


function drawHangman(step) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#ff2a6d";
    ctx.lineWidth = 3;
    
    ctx.beginPath();
    ctx.moveTo(60, 350);
    ctx.lineTo(300, 350);
    ctx.moveTo(180, 350);
    ctx.lineTo(180, 60);
    ctx.lineTo(280, 60);
    ctx.lineTo(280, 100);
    ctx.stroke();
    
    if(step >= 1) { ctx.beginPath(); ctx.arc(280, 130, 22, 0, Math.PI * 2); ctx.stroke(); }
    if(step >= 2) { ctx.beginPath(); ctx.moveTo(280, 152); ctx.lineTo(280, 230); ctx.stroke(); }
    if(step >= 3) { ctx.beginPath(); ctx.moveTo(280, 170); ctx.lineTo(245, 200); ctx.stroke(); }
    if(step >= 4) { ctx.beginPath(); ctx.moveTo(280, 170); ctx.lineTo(315, 200); ctx.stroke(); }
    if(step >= 5) { ctx.beginPath(); ctx.moveTo(280, 230); ctx.lineTo(250, 280); ctx.stroke(); }
    if(step >= 6) { ctx.beginPath(); ctx.moveTo(280, 230); ctx.lineTo(310, 280); ctx.stroke(); }
}

function updateWordDisplay() {
    if (!wordDisplayDiv) return;
    let disp = "";
    for(let ch of secretWord) {
        if(guessed.has(ch)) disp += ch + " ";
        else disp += "_ ";
    }
    wordDisplayDiv.innerText = disp.trim();
}

function createKeyboard() {
    if (!keyboardDiv) return;
    keyboardDiv.innerHTML = "";
    const ruLetters = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ".split("");
    
    ruLetters.forEach(letter => {
        const btn = document.createElement('button');
        btn.textContent = letter;
        btn.classList.add('key-btn');
        if(!gameActive || guessed.has(letter)) btn.disabled = true;
        btn.addEventListener('click', () => guessLetter(letter, btn));
        keyboardDiv.appendChild(btn);
    });
}

function disableAllKeys(disable = true) {
    document.querySelectorAll('.key-btn').forEach(btn => btn.disabled = disable);
}

function refreshKeyboardState() {
    document.querySelectorAll('.key-btn').forEach(btn => {
        const letter = btn.textContent;
        if(!gameActive || guessed.has(letter) || mistakes >= maxMistakes) btn.disabled = true;
        else btn.disabled = false;
    });
}

function guessLetter(letter, btnElement) {
    if(!gameActive) return;
    if(guessed.has(letter)) return;
    
    guessed.add(letter);
    
    if(secretWord.includes(letter)) {
        updateWordDisplay();
        let win = true;
        for(let ch of secretWord) if(!guessed.has(ch)) { win = false; break; }
        if(win) {
            gameActive = false;
            gameMessageDiv.innerHTML = "🎉 ПОБЕДА! Ты спас человечка! 🎉";
            addWin();
            disableAllKeys(true);
        }
    } else {
        mistakes++;
        wrongCounterSpan.innerText = mistakes;
        drawHangman(mistakes);
        if(mistakes >= maxMistakes) {
            gameActive = false;
            gameMessageDiv.innerHTML = `💀 ПОРАЖЕНИЕ! Слово было: ${secretWord}`;
            addLoss();
            disableAllKeys(true);
        }
    }
    refreshKeyboardState();
}

function startNewGame() {
    currentCategory = categorySelect ? categorySelect.value : "animals";
    const wordArray = wordsDB[currentCategory];
    secretWord = wordArray[Math.floor(Math.random() * wordArray.length)];
    guessed.clear();
    mistakes = 0;
    gameActive = true;
    hintUsed = false;
    
    if (wrongCounterSpan) wrongCounterSpan.innerText = mistakes;
    if (gameMessageDiv) gameMessageDiv.innerHTML = "";
    
    drawHangman(0);
    updateWordDisplay();
    createKeyboard();
    refreshKeyboardState();
}

function giveHint() {
    if(hintUsed || !gameActive) {
        gameMessageDiv.innerHTML = "❌ Подсказка уже использована или игра окончена!";
        return;
    }
    for(let ch of secretWord) {
        if(!guessed.has(ch)) {
            guessed.add(ch);
            hintUsed = true;
            updateWordDisplay();
            refreshKeyboardState();
            let allGuessed = true;
            for(let l of secretWord) if(!guessed.has(l)) allGuessed = false;
            if(allGuessed) {
                gameActive = false;
                gameMessageDiv.innerHTML = "🎉 ПОБЕДА! Подсказка помогла!";
                addWin();
                disableAllKeys(true);
            }
            break;
        }
    }
}


window.addEventListener('keydown', (e) => {
    if(!gameActive) return;
    let key = e.key.toUpperCase();
    if(/[А-ЯЁ]/.test(key)) {
        const btns = document.querySelectorAll('.key-btn');
        for(let btn of btns) {
            if(btn.textContent === key && !btn.disabled) {
                btn.click();
                break;
            }
        }
    }
});


let darkTheme = true;

function toggleTheme() {
    const root = document.documentElement.style;
    const body = document.body;
    
    if (darkTheme) {
        // Переключаем на светлую тему
        body.classList.add('light-theme');
        root.setProperty('--bg-gradient', 'linear-gradient(135deg, #e8eef5 0%, #d4deec 100%)');
        root.setProperty('--glass-bg', 'rgba(255, 255, 255, 0.75)');
        root.setProperty('--text-primary', '#1e293b');
        root.setProperty('--neon-blue', '#3b82f6');
        root.setProperty('--neon-pink', '#e11d48');
        root.setProperty('--neon-gold', '#d97706');
        darkTheme = false;
        localStorage.setItem('hangmanTheme', 'light');
    } else {
        // Переключаем на тёмную тему
        body.classList.remove('light-theme');
        root.setProperty('--bg-gradient', 'linear-gradient(135deg, #0a0f2a 0%, #1a103c 100%)');
        root.setProperty('--glass-bg', 'rgba(20, 25, 55, 0.65)');
        root.setProperty('--text-primary', '#f0f3ff');
        root.setProperty('--neon-blue', '#00d4ff');
        root.setProperty('--neon-pink', '#ff2a6d');
        root.setProperty('--neon-gold', '#ffd700');
        darkTheme = true;
        localStorage.setItem('hangmanTheme', 'dark');
    }
}


function loadTheme() {
    const savedTheme = localStorage.getItem('hangmanTheme');
    if (savedTheme === 'light') {
        toggleTheme(); 
    }
}


document.addEventListener('DOMContentLoaded', () => {
    loadTheme(); 
    
   
    

    const globalThemeBtn = document.getElementById('globalThemeToggle');
    if (globalThemeBtn) {
        globalThemeBtn.addEventListener('click', toggleTheme);
    }
    

    const gameThemeBtn = document.getElementById('themeToggleBtn');
    if (gameThemeBtn) {
        gameThemeBtn.addEventListener('click', toggleTheme);
    }
});


const galleryImages = [
    { url: "https://img.sanishtech.com/u/a9c2ef0c9ba05ea12a6cfdd164cff141.png", title: "0 ошибок", desc: "Первый этап виселицы" },
    { url: "https://img.sanishtech.com/u/330670614455c76916b16c1bfc71551c.png", title: "1 ошибка", desc: "Второй этап виселицы" },
    { url: "https://img.sanishtech.com/u/05e9d8cc4cc6716cc454f0a426627dea.png", title: "2 ошибки", desc: "Третий этап виселицы" },
    { url: "https://img.sanishtech.com/u/f218e4b9a18595811fc3f8b66bf752df.png", title: "3 ошибки", desc: "Четвёртый этап виселицы" },
    { url: "https://img.sanishtech.com/u/cbb79ffbf89db1e4ceaec2ce8aebfaf1.png", title: "4 ошибки", desc: "Пятый этап виселицы" },
    { url: "https://img.sanishtech.com/u/f3f8452cb7dc00399b3d72ebeaf5481c.png", title: "5 ошибок", desc: "Шестой этап виселицы" },
    { url: "https://img.sanishtech.com/u/8fbf44123d613f2d03d8bb16acb0de41.png", title: "6 ошибок", desc: "Седьмой этап виселицы" },
    { url: "https://img.sanishtech.com/u/d46e4a3dd6aba0d8251e2036493f36a1.png", title: "Игровой интерфейс", desc: "Восьмой этап виселицы" }
];

function buildGallery() {
    const grid = document.getElementById('galleryGrid');
    if(!grid) return;
    grid.innerHTML = "";
    
    galleryImages.forEach((img, idx) => {
        const card = document.createElement('div');
        card.className = "image-card";
        card.innerHTML = `
            <img src="${img.url}" alt="${img.title}" loading="lazy">
            <div class="card-info">
                <h3>${img.title}</h3>
                <p>${img.desc}</p>
                <button class="like-btn" data-idx="${idx}">
                    <i class="far fa-heart"></i> 
                    <span class="like-count">0</span>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
    
    const likes = JSON.parse(localStorage.getItem('galleryLikes')) || {};
    document.querySelectorAll('.like-btn').forEach(btn => {
        const idx = btn.getAttribute('data-idx');
        const countSpan = btn.querySelector('.like-count');
        if(likes[idx]) countSpan.innerText = likes[idx];
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            let likesNew = JSON.parse(localStorage.getItem('galleryLikes')) || {};
            let current = likesNew[idx] || 0;
            current++;
            likesNew[idx] = current;
            localStorage.setItem('galleryLikes', JSON.stringify(likesNew));
            countSpan.innerText = current;
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
        });
    });
}


const pages = {
    home: document.getElementById('homePage'),
    gallery: document.getElementById('galleryPage'),
    game: document.getElementById('gamePage'),
    contacts: document.getElementById('contactsPage')
};

function showPage(pageId) {
    Object.values(pages).forEach(page => { if(page) page.classList.remove('active-page'); });
    if(pages[pageId]) pages[pageId].classList.add('active-page');
    
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.nav-btn[data-page="${pageId}"]`);
    if(activeBtn) activeBtn.classList.add('active');
    
    if(pageId === 'gallery') buildGallery();
    if(pageId === 'game') startNewGame();
    if(pageId === 'home') {
        setTimeout(() => animateRuleNumbers(), 300);
    }
}


function animateRuleNumbers() {
    let totalWords = 0;
    for (let category in wordsDB) {
        totalWords += wordsDB[category].length;
    }
    const categoriesCount = Object.keys(wordsDB).length;
    
    animateNumber('totalWordsCount', 0, totalWords, 1200);
    animateNumber('totalCategoriesCount', 0, categoriesCount, 1000);
    
    const maxMistakesEl = document.getElementById('maxMistakesCount');
    const hintCountEl = document.getElementById('hintCount');
    
    if (maxMistakesEl) {
        maxMistakesEl.style.animation = 'none';
        maxMistakesEl.offsetHeight;
        maxMistakesEl.style.animation = 'numberGlow 0.6s ease forwards';
    }
    if (hintCountEl) {
        hintCountEl.style.animation = 'none';
        hintCountEl.offsetHeight;
        hintCountEl.style.animation = 'numberGlow 0.6s ease forwards';
    }
}

function animateNumber(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const startTime = performance.now();
    const step = (currentTime) => {
        const elapsed = currentTime - startTime;
        let progress = Math.min(elapsed / duration, 1);
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(start + (end - start) * easeOutCubic);
        element.textContent = currentValue;
        
        element.style.transform = 'scale(1.1)';
        setTimeout(() => {
            if (element) element.style.transform = 'scale(1)';
        }, 100);
        
        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            element.textContent = end;
        }
    };
    
    requestAnimationFrame(step);
}


(function fastStatsSlider() {
    const statsImages = [
        'https://i.pinimg.com/736x/12/e1/f5/12e1f5e1fb25e79fb337495257e60f64.jpg',
        'https://i.pinimg.com/736x/10/b5/5c/10b55c244835a9c53a438d4f400923b4.jpg'
    ];
    
    const statsBgLayer = document.querySelector('.stats-animated-card .stats-bg-layer');
    
    if (!statsBgLayer) {
        setTimeout(() => {
            const retryLayer = document.querySelector('.stats-animated-card .stats-bg-layer');
            if (retryLayer) setupStatsSlider(retryLayer, statsImages);
        }, 500);
        return;
    }
    
    function setupStatsSlider(layer, images) {
        layer.innerHTML = '';
        layer.style.position = 'absolute';
        layer.style.top = '0';
        layer.style.left = '0';
        layer.style.width = '100%';
        layer.style.height = '100%';
        layer.style.overflow = 'hidden';
        
        const img1 = document.createElement('div');
        const img2 = document.createElement('div');
        
        [img1, img2].forEach(img => {
            img.style.position = 'absolute';
            img.style.top = '0';
            img.style.left = '0';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.backgroundSize = 'cover';
            img.style.backgroundPosition = 'center';
            img.style.backgroundRepeat = 'no-repeat';
            img.style.transition = 'opacity 0.8s ease-in-out';
            img.style.opacity = '0';
            layer.appendChild(img);
        });
        
        img1.style.backgroundImage = `url('${images[0]}')`;
        img1.style.opacity = '1';
        img2.style.backgroundImage = `url('${images[1]}')`;
        
        let currentImg = 1;
        let imageIdx = 1;
        
        setInterval(() => {
            imageIdx = (imageIdx + 1) % images.length;
            const nextImage = imageIdx;
            
            if (currentImg === 1) {
                img2.style.backgroundImage = `url('${images[nextImage]}')`;
                img2.style.opacity = '1';
                img1.style.opacity = '0';
                currentImg = 2;
            } else {
                img1.style.backgroundImage = `url('${images[nextImage]}')`;
                img1.style.opacity = '1';
                img2.style.opacity = '0';
                currentImg = 1;
            }
        }, 4000);
        
        const overlay = document.createElement('div');
        overlay.style.position = 'absolute';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'linear-gradient(135deg, rgba(0,0,0,0.5), rgba(79,70,229,0.2))';
        overlay.style.zIndex = '5';
        overlay.style.pointerEvents = 'none';
        layer.appendChild(overlay);
    }
    
    setupStatsSlider(statsBgLayer, statsImages);
})();



(function setupRulesStaticBackground() {
    const rulesImage = 'https://i.pinimg.com/1200x/5a/37/f5/5a37f59c3017e965db2b887821df0127.jpg';
    const rulesBgLayer = document.querySelector('.rules-animated-card .rules-bg-layer');
    
    if (!rulesBgLayer) {
        setTimeout(() => {
            const retryLayer = document.querySelector('.rules-animated-card .rules-bg-layer');
            if (retryLayer) setupRulesStatic(retryLayer, rulesImage);
        }, 500);
        return;
    }
    
    function setupRulesStatic(layer, imageUrl) {
        layer.innerHTML = '';
        layer.style.position = 'absolute';
        layer.style.top = '0';
        layer.style.left = '0';
        layer.style.width = '100%';
        layer.style.height = '100%';
        layer.style.overflow = 'hidden';
        
        const bgImg = document.createElement('div');
        bgImg.style.position = 'absolute';
        bgImg.style.top = '0';
        bgImg.style.left = '0';
        bgImg.style.width = '100%';
        bgImg.style.height = '100%';
        bgImg.style.backgroundImage = `url('${imageUrl}')`;
        bgImg.style.backgroundSize = 'cover';
        bgImg.style.backgroundPosition = 'center';
        bgImg.style.backgroundRepeat = 'no-repeat';
        bgImg.style.opacity = '0.3';
        bgImg.style.transition = 'opacity 0.5s ease';
        bgImg.style.zIndex = '1';
        layer.appendChild(bgImg);
        
        const overlay = document.createElement('div');
        overlay.style.position = 'absolute';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'linear-gradient(135deg, rgba(0,0,0,0.6), rgba(79,70,229,0.25))';
        overlay.style.zIndex = '2';
        overlay.style.pointerEvents = 'none';
        layer.appendChild(overlay);
        
        setTimeout(() => {
            bgImg.style.opacity = '0.35';
        }, 100);
    }
    
    setupRulesStatic(rulesBgLayer, rulesImage);
})();


document.addEventListener('DOMContentLoaded', () => {
    loadStats();
    startNewGame();
    buildGallery();
    animateRuleNumbers();
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => showPage(btn.dataset.page));
    });
    
    document.getElementById('quickPlayBtn')?.addEventListener('click', () => showPage('game'));
    document.getElementById('resetStatsBtn')?.addEventListener('click', resetStats);
    document.getElementById('newGameBtn')?.addEventListener('click', startNewGame);
    document.getElementById('hintBtn')?.addEventListener('click', giveHint);
    if(categorySelect) categorySelect.addEventListener('change', startNewGame);
    document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
    
    document.getElementById('contactForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('✉️ Спасибо! Ваше сообщение отправлено');
        e.target.reset();
    });
    
    showPage('home');
});

