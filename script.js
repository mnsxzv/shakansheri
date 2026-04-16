// Сұрақтар базасы (Жеңіл - 1, Орташа - 2, Қиын - 3)
const questions = {
    story: {
        1: [
            { q: `Атабек ақсақал Шақанға қандай қару ұсынды және Шақан не істеді?`, a: `Орыс мылтығын ұсынды, бірақ Шақан оны алмай, өзінің білтелі мылтығын артық көрді.` },
            { q: `Роман қай өңірде басталады?`, a: `Сырдария өзені бойында, тоғайлы өңірде.` },
            { q: `Шақанның негізгі кәсібі қандай?`, a: `Аңшылық, саятшылық.` },
            { q: `Шақанның әкесінің аты кім?`, a: `Қалқаман.` },
            { q: `Шақанның отбасы мүшелері кімдер?`, a: `Әйелі және кішкентай баласы.` },
            { q: `Шақанның әйелі қалай қаза тапты?`, a: `Жолбарыс шабуылынан.` },
            { q: `Баласының тағдыры не болды?`, a: `Ол да жолбарыстың құрбаны болды.` },
            { q: `Шақан қандай аңды аулауға кірісті?`, a: `Жолбарысты.` },
            { q: `Шақанның бетінде қандай белгі болды?`, a: `Жара ізі (тыртық).` }
        ],
        2: [
            { q: `Меңсұлу алғаш Шақанды қалай қабылдады?`, a: `Әуелі оны жау ма, аң ба деп күмәнданып, кейін Шақан-Шері екенін біліп, сөйлесті.` },
            { q: `Атабек ақсақал не себепті алғашында Шақанды жолбарысқа жібермеді?`, a: `Жолбарысты киелі аң деп санап, тәуекелдің шегі бар екенін айтып, қауіптен сақтандырғысы келді.` },
            { q: `Жолбарыс қайта қауіп төндірген қандай жағдайда Атабек ақсақал шешімін өзгертті?`, a: `Он шақты күннен кейін жолбарыс тағы да жылқыға шауып, елге үрей туғызғанда, Шақанға батасын берді.` },
            { q: `Жолбарыс пен Шақанның шайқасы кезінде Шақанды өлімнен не құтқарды?`, a: `Оның үстіндегі қалың киімі (жолбарыс көбе) тырнақ пен тістен қорғады.` },
            { q: `Шақан неге ант берді?`, a: `Барлық жолбарысты қырып, кек алуға.` },
            { q: `Неге оны «Шері» деп атады?`, a: `Ержүрек, батыл, жыртқышқа қарсы тұрғаны үшін.` },
            { q: `Шақан қанша жыл бойы аң аулады?`, a: `Көп жылдар бойы (ондаған жыл).` },
            { q: `Атабек ақсақал Шақанды қалай қарсы алды?`, a: `Құрметпен, қонақ ретінде.` },
            { q: `Шақан неге елден бөлініп кетті?`, a: `Ешкімге бағынғысы келмегендіктен және еркін, өз бетінше өмір сүру үшін.` },
            { q: `Жолбарыс үйге кіріп келгенде Шақан неліктен қимылсыз қатып қалды?`, a: `Күтпеген апаттан шошып, денесін жасын ұрғандай сезініп, есеңгіреп қалды.` }
        ],
        3: [
            { q: `Жолбарыстың мінез-құлқы мен әрекеті арқылы қандай сипаттары көрінеді?`, a: `Жолбарыс айлакер, сақ, күшті, із жасыра алады, жемін алып қашып, қауіптен бой тасалайды.` },
            { q: `Мәтінде Шақан-Шері туралы ел аузындағы аңыз қалай беріледі?`, a: `Ел ішінде Шақан күндіз адам, түнде жолбарысқа айналады деген аңыз айтылады, бірақ бұл шындық емес, тек халықтың қиялы.` },
            { q: `Жауқашар батырдың қаза табуына не себеп болды және бұл оқиға қалай сипатталады?`, a: `Көп жолбарыс өлтіріп, тәкаппарлыққа ұрынған соң, бір шайқаста жолбарыс артынан соғып, мойын омыртқасын үзіп, қаза тапты.` },
            { q: `Шақан жолбарысты өлтіргеннен кейін өзін қалай бағалайды және қандай ойға келеді?`, a: `Өзін “өлген адаммын” деп санап, жаным өлген, тек тәнім тірі деп ойлайды.` },
            { q: `Шақанның “Шері” атын қабылдауы қандай ішкі өзгерісті білдіреді?`, a: `Бұл оның адамдық болмысынан алыстап, кек пен жауыздық жолына түскенін көрсетеді.` },
            { q: `Шақанның ішкі қайшылығы қай тұста айқын көрінеді?`, a: `Ол өзін әрі тірі, әрі өлі деп санаған кезде, адамдық пен жыртқыштық арасында қалған сәтінде.` },
            { q: `Шақанның жалғыздыққа ұшырауының негізгі себептері қандай?`, a: `Ол адамдардан саналы түрде алыстайды. Кек алу жолын таңдап, махаббаттан, отбасыдан бас тартады.` },
            { q: `Шақан бейнесі арқылы автор қандай философиялық ой жеткізеді?`, a: `Кекке берілу өмірді құртатынын және табиғатпен күресудің емес, үйлесімде өмір сүрудің маңызды екенін жеткізеді.` },
            { q: `Төренің «Адам-жолбарыс?» деген сұрағының мәні неде?`, a: `Төре тұтқынның бойынан кәдімгі пендеге тән емес зор айбат пен жыртқыштық қайратты көріп таңғалды.` }
        ]
    },
    random: {
        1: [
            { q: `Тұтқынның үстіне киген киімдері неден және қалай жасалған?`, a: `Барлық киімі — жолбарыс терісінен тігілген.` },
            { q: `Шақан мен оның отбасы қайда көшіп келді?`, a: `Елден бөлініп, қалың қамысты Қапшағай өңіріне көшіп келген.` },
            { q: `Шақан баласына қырғауылды қалай аулайтынын айтып берді?`, a: `Атпен қуып, шаршап жерге қонғанда қамшымен ұрып алатынын айтты.` },
            { q: `Жолбарыс Ажарды қалай өлтірді?`, a: `Желкесінен тістеп, мойнын бір-ақ шайнап үзіп жіберді.` },
            { q: `Құба-мергеннің айтуынша, жолбарыс терісі ненің белгісі?`, a: `Нағыз ерліктің белгісі («Төрінде терісі жоқ үйден батыр тумайды»).` },
            { q: `Топтың ең алдында және ең артында кімдер келе жатты?`, a: `Ең алдында — Құба-мерген, ең артында — Шақан.` },
            { q: `Аңшылардың жоспары неліктен бұзылды?`, a: `Бір жігіттің жүйкесі шыдамай, садақ оғын мерзімінен бұрын атып жібергендіктен.` },
            { q: `Өлтірілген жолбарыстан ескі жарақат табылды ма?`, a: `Жоқ, оның денесінен ешқандай ескі жарақат ізі байқалмады.` }
        ],
        2: [
            { q: `Атабек ақсақал жолбарыс туралы қандай көзқарасын қай сөздері арқылы білдірді?`, a: `“Аң болса да киелі... жесін, тойсын, жөніне кетсін” деген сөздері арқылы жолбарысты киелі деп санағанын көрсетті.` },
            { q: `Меңсұлу мен Шақан жолбарыс шапқан жерге барғанда қандай көрініске тап болды?`, a: `Тай да, жолбарыс та жоқ болды, тек жылқының тапталған ізі мен жолбарыстың ізі ғана қалған.` },
            { q: `Шақан Меңсұлуға не деді?`, a: `«Кек алуды аяқтаған соң ораламын» деді.` },
            { q: `Тұтқынның бетіндегі жарақаттар оған қандай кейіп береді?`, a: `Бетіндегі үш қатар терең тыртық пен жырық ұрты оны адам шошырлық, жыртқыш аңға ұқсас айбатты етіп көрсетеді.` },
            { q: `Шақанның елден бөлініп, қамысқа көшуіне не себеп болды?`, a: `Жалтақ Жантай деген болыстың жерін тартып алып, жасаған қорлығына шыдамай көшіп кетті.` },
            { q: `Адамның аңнан басты артықшылығы неде?`, a: `Аңда тек тіс пен тырнақ болса, адамда ақыл, парасат және бес қару бар.` },
            { q: `Қалың қамыс арасында келе жатқан жігіттер неге қорықты?`, a: `Қамыс өте биік әрі тығыз болғандықтан, жолбарыс тұтқиылдан шабуылдайды деп сескенді.` },
            { q: `Жолбарыс атты өлтірген соң неге қашып кетті?`, a: `Көп адамның айбатынан ығып немесе алған бетінен қайтып, аулаққа қарай қашты.` },
            { q: `Құба-мерген неліктен «Бұл — басқа жолбарыс» деді?`, a: `Себебі нағыз «кісі жегіш» жолбарыстың денесінде оқ немесе жебе ізі болуы керек еді.` }
        ],
        3: [
            { q: `Атабек ақсақал жолбарыс көбенің тарихын қай сәтте және қандай мақсатпен айтып берді?`, a: `Шақанға рұқсат бергеннен кейін, оған рух беру және сақтандыру мақсатында айтты.` },
            { q: `Шақан неге “баяғы Шақан емес” деп сипатталады?`, a: `Ол бұрынғы қарапайым адам емес, кекке толы, тағдыры өзгерген, ішкі дүниесі мүлде басқа адамға айналған.` },
            { q: `Мәтіндегі «Жезтырнақ» туралы әңгіме нені аңғартады?`, a: `Алда келе жатқан үлкен қауіптің (жыртқыш аңмен кездесудің) алғашқы белгісін.` },
            { q: `Бұл оқиға Шақанның тағдырын қалай өзгертеді?`, a: `Бақытты аңшыдан кек жолына түскен, қатыгез адамға айналдырады.` },
            { q: `Шақанның қашуы оның қорқақтығын білдіре ме?`, a: `Жоқ, бұл — санадан тыс қорқыныш (шок). Ажардың өлімін көргенде адамдық сезімі өшіп, жаны қалғанша қашты.` },
            { q: `«Қорқар ештеңе қалған жоқ» деген сөздің мәні ne?`, a: `Жақындарынан айырылған Шақанда өлімнен қорқу сезімі жойылды.` },
            { q: `Мәтіндегі «қамыс мұхиты» теңеуі нені білдіреді?`, a: `Қамыстың шексіздігін, өтпес қалыңдығын және оның ішіндегі қауіптің жұмбақтығын суреттейді.` },
            { q: `Шақанның бұл сәттегі рөлі қандай болды?`, a: `Ол топтың ортасында, қолында білтелі мылтығы бар, жолбарыспен бетпе-бет келетін шешуші сәтте тұрды.` },
            { q: `Жалайыр еліне Шақан туралы қандай хабар жетті?`, a: `«Шақан әйелі мен баласын жолбарыстан арашалап қалыпты, ол нағыз мәрт, ер екен» деген ерлікке толы, бірақ аздап өзгерген хабар жетті.` }
        ]
    }
};

// 24 ұяшықтық жоспар (7x7 тор жиегі бойынша)
const boardPlan = [
    'start', 'story', 'story', 'surprise', 'random', 'story', 'story', // Жоғарғы жақ (0-6)
    'surprise', 'story', 'random', 'story', 'story',                  // Оң жақ (7-11)
    'random', 'surprise', 'story', 'story', 'random', 'story',        // Төменгі жақ (12-17)
    'surprise', 'story', 'random', 'story', 'story', 'story'          // Сол жақ (18-23)
];

const totalCells = boardPlan.length;
let teams = [
    { name: "🐺 Қасқырлар", pos: 0, points: 0, icon: "🐺" },
    { name: "🦅 Қырандар", pos: 0, points: 0, icon: "🦅" },
    { name: "🐎 Тұлпарлар", pos: 0, points: 0, icon: "🐎" },
    { name: "🐆 Барыстар", pos: 0, points: 0, icon: "🐆" }
];
let currentTurn = 0;
let lapCompletedBy = null; // Шеңбердің аяқталуын бақылау

function initBoard() {
    const board = document.getElementById('board');
    // Суретті өшірмеу үшін, барлық ескі периметрлік ұяшықтарды өшіреміз, бірақ `mid-cell`-ді қалдырамыз
    const cellsToRemove = board.querySelectorAll('.cell');
    cellsToRemove.forEach(cell => cell.remove());
    
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.className = `cell cell-${boardPlan[i]}`;
        
        let label = "Сұрақ";
        if(boardPlan[i] === 'start') label = "БАСТАУ";
        if(boardPlan[i] === 'surprise') label = "СЫЙЛЫҚ 🎁";
        if(boardPlan[i] === 'random') label = "КЕЗДЕЙСОҚ 🎲";
        if(boardPlan[i] === 'story') label = "СҰРАҚ 📜";
        
        cell.innerHTML = `<span>${label}</span><div class="token-container" id="cell-tokens-${i}"></div>`;
        
        // Позициялау логикасын 7x7 тор жиегі бойынша 24 периметрлік ұяшыққа түзеттік
        let row, col;
        if (i < 7) { 
            // Top: Row 1, Col 1-7
            row = 1; 
            col = i + 1; 
        } else if (i < 12) { 
            // Right: Row 2-6, Col 7
            row = (i - 7) + 2; 
            col = 7; 
        } else if (i < 19) { 
            // Bottom: Row 7, Col 7-1
            row = 7; 
            col = 7 - (i - 12); 
        } else { 
            // Left: Row 6-2, Col 1
            row = 6 - (i - 19); 
            col = 1; 
        }
        
        cell.style.gridRow = row;
        cell.style.gridColumn = col;
        board.appendChild(cell);
    }
    drawTokens();
}

function drawTokens() {
    for (let i = 0; i < totalCells; i++) {
        const container = document.getElementById(`cell-tokens-${i}`);
        if (container) container.innerHTML = '';
    }
    teams.forEach((team) => {
        const span = document.createElement('span');
        span.className = 'token';
        span.innerText = team.icon;
        const container = document.getElementById(`cell-tokens-${team.pos}`);
        if (container) container.appendChild(span);
    });
}

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalActions = document.getElementById('modal-actions');

function showModal(title, text, btns) {
    modalTitle.innerText = title;
    modalText.innerHTML = text;
    modalActions.innerHTML = '';
    btns.forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'glass-btn';
        btn.innerText = b.text;
        btn.onclick = b.action;
        modalActions.appendChild(btn);
    });
    modal.classList.remove('hidden');
}

function handleCell(team) {
    const type = boardPlan[team.pos];
    
    if (type === 'start') {
        showModal("Бастау", "Сіз бастапқы нүктеде тұрсыз.", [{ text: "Келесі кезек", action: checkWinOrNext }]);
    } else if (type === 'surprise') {
        const bonus = Math.random() > 0.5 ? 2 : 1;
        team.points += bonus;
        showModal("Сыйлық! 🎁", `Сәттілік! Сізге тегін <b>+${bonus} ұпай</b> берілді.`, [{ text: "Рақмет!", action: checkWinOrNext }]);
    } else {
        const typeKz = type === 'story' ? 'Негізгі сұрақ 📜' : 'Кездейсоқ сұрақ 🎲';
        showModal(typeKz, "Қиындық деңгейін таңдаңыз:", [
            { text: "Жеңіл (1 ұпай)", action: () => ask(type, 1) },
            { text: "Орташа (2 ұпай)", action: () => ask(type, 2) },
            { text: "Қиын (3 ұпай)", action: () => ask(type, 3) }
        ]);
    }
}

function ask(type, level) {
    const qList = questions[type][level];
    const qData = qList[Math.floor(Math.random() * qList.length)];
    
    showModal(`Сұрақ (${level} ұпай)`, `<b>${qData.q}</b>`, [
        { text: "Жауапты көрсету", action: () => showAnswer(qData, level) }
    ]);
}

function showAnswer(qData, level) {
    showModal(`Дұрыс жауап`, `<b>${qData.q}</b><br><br><span style='color:#0052cc;'>${qData.a}</span>`, [
        { text: `Дұрыс жауап бердік (+${level})`, action: () => { teams[currentTurn].points += level; checkWinOrNext(); } },
        { text: "Қате жауап бердік", action: checkWinOrNext }
    ]);
}

function checkWinOrNext() {
    updateScore();
    if (lapCompletedBy !== null) {
        showGameOverModal();
    } else {
        nextTurn();
    }
}

function updateScore() {
    const container = document.getElementById(`score-${currentTurn}`);
    if (container) container.innerText = teams[currentTurn].points;
}

function nextTurn() {
    modal.classList.add('hidden');
    const oldTeamCard = document.getElementById(`team-${currentTurn}`);
    if (oldTeamCard) oldTeamCard.classList.remove('active');
    
    currentTurn = (currentTurn + 1) % 4;
    
    const newTeamCard = document.getElementById(`team-${currentTurn}`);
    if (newTeamCard) newTeamCard.classList.add('active');
    
    const currentTeamName = document.getElementById('current-team-name');
    if (currentTeamName) currentTeamName.innerText = teams[currentTurn].name;
    
    const rollBtn = document.getElementById('roll-btn');
    if (rollBtn) rollBtn.disabled = false;
    
    const diceValue = document.getElementById('dice-value');
    if (diceValue) diceValue.innerText = '?';
}

function showGameOverModal() {
    const winner = [...teams].sort((a,b) => b.points - a.points)[0];
    showModal("🎉 Ойын аяқталды! 🎉", 
        `<b>${lapCompletedBy.name}</b> бірінші болып шеңберді толық айналып өтті!<br><br>
        🏆 <b>Жеңімпаз: ${winner.name} (${winner.points} ұпай)</b>`, [
        { text: "Жаңа ойын бастау", action: () => location.reload() }
    ]);
}

document.getElementById('roll-btn').onclick = function() {
    this.disabled = true;
    const roll = Math.floor(Math.random() * 6) + 1;
    document.getElementById('dice-value').innerText = roll;
    
    const team = teams[currentTurn];
    const nextPos = team.pos + roll;
    
    // Егер шеңбер айналып өтсе
    if (nextPos >= totalCells) {
        lapCompletedBy = team;
        team.pos = nextPos % totalCells;
    } else {
        team.pos = nextPos;
    }
    
    drawTokens();
    setTimeout(() => handleCell(team), 600);
};

document.getElementById('end-game-btn').onclick = showGameOverModal;

// Іске қосу
window.onload = initBoard;