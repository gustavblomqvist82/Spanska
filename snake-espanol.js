(function () {
  'use strict';

  const panel = document.getElementById('snake-panel');
  if (!panel) return;

  const canvas = document.getElementById('snake-board');
  const ctx = canvas.getContext('2d');
  const promptEl = document.getElementById('snake-prompt');
  const scoreEl = document.getElementById('snake-score');
  const timeEl = document.getElementById('snake-time');
  const messageEl = document.getElementById('snake-message');
  const startButton = document.getElementById('snake-start');
  const restartButton = document.getElementById('snake-restart');
  const pauseButton = document.getElementById('snake-pause');
  const profileKey = 'holaSnakePreviewProfileV1';
  const skins = [
    { id: 'grass', name: 'Gräs', cost: 0, head: '#285c43', body: '#86a77f', description: 'Klassisk grön' },
    { id: 'diamond', name: 'Diamant', cost: 40, head: '#36c9d8', body: '#9beaf0', description: 'Klar diamantblå' },
    { id: 'emerald', name: 'Smaragd', cost: 60, head: '#087f55', body: '#51c99a', description: 'Djup smaragdgrön' },
    { id: 'obsidian', name: 'Obsidian', cost: 80, head: '#382d52', body: '#78678e', description: 'Mörk och mystisk' },
    { id: 'lava', name: 'Lava', cost: 100, head: '#d44724', body: '#f49a39', description: 'Glödande lava' },
    { id: 'gold', name: 'Guld', cost: 120, head: '#c18a16', body: '#f2d36e', description: 'Skinande guld' },
    { id: 'ice', name: 'Is', cost: 140, head: '#719fd7', body: '#c2e0fa', description: 'Frostig is' },
    { id: 'rainbow', name: 'Regnbåge', cost: 200, head: '#a44ac2', body: '#e18aaf', description: 'Färgstark favorit' }
  ];
  const defaultProfile = { coins: 0, bestScore: 0, rounds: 0, selectedSkin: 'grass', unlocked: ['grass'] };
  let profile = loadProfile();
  let roundPaid = false;

  function loadProfile() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(profileKey) || 'null');
      if (!saved || typeof saved !== 'object') return { ...defaultProfile, unlocked: ['grass'] };
      return {
        coins: Math.max(0, Number(saved.coins) || 0),
        bestScore: Math.max(0, Number(saved.bestScore) || 0),
        rounds: Math.max(0, Number(saved.rounds) || 0),
        selectedSkin: skins.some((skin) => skin.id === saved.selectedSkin) ? saved.selectedSkin : 'grass',
        unlocked: Array.isArray(saved.unlocked) ? [...new Set(['grass', ...saved.unlocked.filter((id) => skins.some((skin) => skin.id === id))])] : ['grass']
      };
    } catch (error) {
      return { ...defaultProfile, unlocked: ['grass'] };
    }
  }

  function saveProfile() {
    try { window.localStorage.setItem(profileKey, JSON.stringify(profile)); } catch (error) { /* storage may be disabled */ }
  }

  function renderProfile() {
    let section = document.getElementById('snake-profile');
    if (!section) {
      section = document.createElement('section');
      section.id = 'snake-profile';
      section.className = 'snake-profile';
      section.innerHTML = '<div class="snake-profile-head"><div><span class="snake-eyebrow">DIN SPELPROFIL · FÖRHANDSVISNING</span><h3>Snake-garaget</h3><p>Spara rekord, samla testmynt och välj orm.</p></div><div class="snake-wallet"><span>🪙</span><strong id="snake-coins">0</strong><small>testmynt</small></div></div><div class="snake-profile-stats"><div><strong id="snake-best">0</strong><span>Bästa poäng</span></div><div><strong id="snake-rounds">0</strong><span>Spelade rundor</span></div><div><strong id="snake-skins-count">1/8</strong><span>Upplåsta skins</span></div></div><div class="snake-shop-head"><h4>Välj din orm</h4><span>Vinn rundor för fler mynt</span></div><div class="snake-skin-grid" id="snake-skin-grid"></div><p class="snake-local-note">Förhandsprofilen sparas endast i den här webbläsaren. Mynt och köp är testdata – de är ännu inte kopplade till ditt konto.</p>';
      panel.querySelector('.snake-game').appendChild(section);
    }
    section.querySelector('#snake-coins').textContent = profile.coins;
    section.querySelector('#snake-best').textContent = profile.bestScore;
    section.querySelector('#snake-rounds').textContent = profile.rounds;
    section.querySelector('#snake-skins-count').textContent = profile.unlocked.length + '/8';
    section.querySelector('#snake-skin-grid').innerHTML = skins.map((skin) => {
      const unlocked = profile.unlocked.includes(skin.id);
      const selected = profile.selectedSkin === skin.id;
      const action = selected ? 'Vald' : unlocked ? 'Välj skin' : 'Lås upp · ' + skin.cost + ' 🪙';
      return '<article class="snake-skin-card' + (selected ? ' is-selected' : '') + '"><span class="snake-skin-preview" style="--skin-head:' + skin.head + ';--skin-body:' + skin.body + '"><i></i><i></i><i></i></span><strong>' + skin.name + '</strong><small>' + skin.description + '</small><button type="button" data-snake-skin="' + skin.id + '"' + (selected || (!unlocked && profile.coins < skin.cost) ? ' disabled' : '') + '>' + action + '</button></article>';
    }).join('');
  }

  function settleRound() {
    if (roundPaid) return;
    roundPaid = true;
    const earned = Math.max(1, Math.floor(score / 20)) + (score >= 50 ? 3 : 0);
    profile.coins += earned;
    profile.rounds += 1;
    profile.bestScore = Math.max(profile.bestScore, score);
    saveProfile();
    renderProfile();
    messageEl.textContent += ' +' + earned + ' testmynt till din lokala profil.';
  }

  panel.addEventListener('click', (event) => {
    const button = event.target.closest('[data-snake-skin]');
    if (!button) return;
    const skin = skins.find((item) => item.id === button.dataset.snakeSkin);
    if (!skin) return;
    if (!profile.unlocked.includes(skin.id)) {
      if (profile.coins < skin.cost) return;
      profile.coins -= skin.cost;
      profile.unlocked.push(skin.id);
    }
    profile.selectedSkin = skin.id;
    saveProfile();
    renderProfile();
    draw();
  });

  const profileStyle = document.createElement('style');
  profileStyle.textContent = '.snake-profile{margin-top:28px;padding:24px;border:1px solid var(--line);border-radius:20px;background:#faf8f1}.snake-profile-head,.snake-shop-head{display:flex;justify-content:space-between;align-items:center;gap:16px}.snake-eyebrow{font-size:.72rem;letter-spacing:.12em;font-weight:800;color:var(--green)}.snake-profile h3{margin:5px 0;font:clamp(1.4rem,2vw,2rem) Georgia,serif}.snake-profile-head p{margin:0;color:var(--muted)}.snake-wallet{display:grid;grid-template-columns:auto auto;gap:2px 8px;align-items:center;padding:12px 18px;border-radius:14px;background:#f2e7c9}.snake-wallet strong{font-size:1.5rem;color:#765314}.snake-wallet small{grid-column:2;color:#765314}.snake-profile-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:20px 0}.snake-profile-stats div{display:grid;gap:4px;padding:14px;border-radius:12px;background:#fff}.snake-profile-stats strong{font-size:1.35rem;color:var(--green)}.snake-profile-stats span,.snake-skin-card small{font-size:.84rem;color:var(--muted)}.snake-shop-head{margin:16px 0 12px}.snake-shop-head h4{margin:0}.snake-shop-head span{font-size:.85rem;color:var(--muted)}.snake-skin-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.snake-skin-card{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 10px;border:1px solid var(--line);border-radius:14px;background:#fff;text-align:center}.snake-skin-card.is-selected{border-color:var(--green);box-shadow:inset 0 0 0 1px var(--green)}.snake-skin-preview{display:flex;align-items:center;gap:3px;height:28px}.snake-skin-preview i{display:block;width:17px;height:17px;border-radius:4px;background:var(--skin-body)}.snake-skin-preview i:first-child{width:20px;height:20px;background:var(--skin-head)}.snake-skin-card button{width:100%;margin-top:auto;padding:8px 7px;border:0;border-radius:20px;background:var(--green);color:white;font-weight:700;cursor:pointer}.snake-skin-card button:disabled{background:#e8e5dc;color:#68685f;cursor:default}.snake-local-note{margin:16px 0 0;font-size:.78rem;color:var(--muted)}@media(max-width:760px){.snake-skin-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.snake-profile{padding:16px}.snake-profile-head{align-items:flex-start}.snake-profile-stats div{padding:10px}.snake-shop-head{align-items:flex-start;flex-direction:column}}';
  document.head.appendChild(profileStyle);


  const COLS = 60;
  const ROWS = 35;
  const CELL = 30;
  const ROUND_SECONDS = 120;
  canvas.width = COLS * CELL;
  canvas.height = ROWS * CELL;

  const gameLevels = {
    beginner: { label: 'Nybörjare', quizLevel: 'beginner', targets: 3, reverse: false, similar: false, outcome: 'Efter den här nivån kan du känna igen vanliga, konkreta ord och enkla översättningar.' },
    easy: { label: 'Lätt', quizLevel: 'easy', targets: 5, reverse: false, similar: false, outcome: 'Efter den här nivån kan du känna igen vanliga ord med fler stavelser och bygga ett större vardagsordförråd.' },
    medium: { label: 'Medel', quizLevel: 'medium', targets: 7, reverse: false, similar: true, outcome: 'Efter den här nivån kan du använda ett bredare ordförråd och skilja mellan närliggande svar.' },
    advanced: { label: 'Avancerad', quizLevel: 'advanced', targets: 9, reverse: true, similar: true, outcome: 'Efter den här nivån kan du möta mer ovanliga ord och översätta i båda riktningarna.' }
  };
  let selectedLevel = 'beginner';
  let snake = [];
  let direction = 'right';
  let nextDirection = 'right';
  let targets = [];
  let currentWord = null;
  let score = 0;
  let timer = null;
  let startedAt = 0;
  let active = false;
  let words = [];
  let usedIds = new Set();
  let paused = false;
  let pausedAt = 0;
  let tickSpeed = 180;

  function getWordBank(level = selectedLevel) {
    try {
      return window.HolaWordBank.getWords({ quizLevel: gameLevels[level].quizLevel })
        .filter((entry) => entry.swedish && entry.spanish && entry.spanish.length < 20);
    } catch (error) {
      return [];
    }
  }

  function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function randomFreeCell(reserved) {
    const occupied = new Set(
      snake.concat(reserved).map((point) => point.x + ',' + point.y)
    );
    const free = [];
    for (let y = 1; y < ROWS - 1; y += 1) {
      for (let x = 1; x < COLS - 1; x += 1) {
        if (!occupied.has(x + ',' + y)) free.push({ x, y });
      }
    }
    return free[Math.floor(Math.random() * free.length)];
  }

  function nextQuestion() {
    let pool = words.filter((entry) => !usedIds.has(entry.id));
    if (!pool.length) {
      usedIds = new Set();
      pool = words;
    }

    currentWord = pool[Math.floor(Math.random() * pool.length)];
    usedIds.add(currentWord.id);

    let distractorPool = words.filter((entry) =>
      entry.id !== currentWord.id &&
      entry.spanish.toLocaleLowerCase('es') !== currentWord.spanish.toLocaleLowerCase('es')
    );
    if (gameLevels[selectedLevel].similar) {
      const sameTopic = distractorPool.filter((entry) => entry.topic === currentWord.topic);
      if (sameTopic.length >= gameLevels[selectedLevel].targets - 1) distractorPool = sameTopic;
    }
    const alternatives = shuffle(distractorPool).slice(0, gameLevels[selectedLevel].targets - 1);
    const reverse = gameLevels[selectedLevel].reverse;
    const choices = shuffle([
      { ...currentWord, correct: true },
      ...alternatives.map((entry) => ({ ...entry, correct: false }))
    ]);

    const reserved = [];
    targets = choices.map((entry) => {
      const point = randomFreeCell(reserved);
      if (point) reserved.push(point);
      return { ...entry, displayText: reverse ? entry.swedish : entry.spanish, ...point };
    }).filter((entry) => Number.isInteger(entry.x) && Number.isInteger(entry.y));

    promptEl.textContent = reverse
      ? 'Vad betyder ”' + currentWord.spanish + '” på svenska?'
      : 'Vad heter ”' + currentWord.swedish + '” på spanska?';
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f0eee5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#e2dfd3';
    ctx.lineWidth = 1;
    for (let x = 0; x <= COLS; x += 1) {
      ctx.beginPath();
      ctx.moveTo(x * CELL, 0);
      ctx.lineTo(x * CELL, ROWS * CELL);
      ctx.stroke();
    }
    for (let y = 0; y <= ROWS; y += 1) {
      ctx.beginPath();
      ctx.moveTo(0, y * CELL);
      ctx.lineTo(COLS * CELL, y * CELL);
      ctx.stroke();
    }

    targets.forEach((target) => {
      const centerX = target.x * CELL + CELL / 2;
      const centerY = target.y * CELL + CELL / 2;
      ctx.font = '800 22px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const labelWidth = Math.ceil(ctx.measureText(target.displayText).width);
      const boxWidth = Math.min(Math.max(labelWidth + 28, 104), 250);
      const boxHeight = 46;
      const boxX = centerX - boxWidth / 2;
      const boxY = centerY - boxHeight / 2;

      ctx.fillStyle = '#d5dfc9';
      ctx.fillRect(target.x * CELL + 1, target.y * CELL + 1, CELL - 2, CELL - 2);
      ctx.fillStyle = '#fffefa';
      ctx.strokeStyle = '#78936f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#20291f';
      ctx.fillText(target.displayText, centerX, centerY, boxWidth - 18);
    });

    const activeSkin = skins.find((skin) => skin.id === profile.selectedSkin) || skins[0];
    snake.forEach((part, index) => {
      if (activeSkin.id === 'rainbow') {
        const colors = ['#e35d6a', '#f0a33b', '#e7d34a', '#53b77a', '#4d9dd7', '#9a69c7'];
        ctx.fillStyle = index === 0 ? '#a44ac2' : colors[index % colors.length];
      } else {
        ctx.fillStyle = index === 0 ? activeSkin.head : activeSkin.body;
      }
      ctx.fillRect(part.x * CELL + 2, part.y * CELL + 2, CELL - 4, CELL - 4);
    });
  }

  function scheduleTicks() {
    window.clearInterval(timer);
    timer = window.setInterval(tick, tickSpeed);
  }

  function finish(message) {
    active = false;
    paused = false;
    window.clearInterval(timer);
    settleRound();
    pauseButton.hidden = true;
    timer = null;
    messageEl.textContent = message;
    startButton.hidden = false;
    startButton.textContent = 'Spela igen';
  }

  function updateClock() {
    const remaining = Math.max(0, ROUND_SECONDS - Math.floor((Date.now() - startedAt) / 1000));
    const minutes = Math.floor(remaining / 60);
    const seconds = String(remaining % 60).padStart(2, '0');
    timeEl.textContent = 'Tid: ' + minutes + ':' + seconds;
    return remaining;
  }

  function tick() {
    if (!active) return;

    direction = nextDirection;
    const head = {
      x: snake[0].x + (direction === 'right' ? 1 : direction === 'left' ? -1 : 0),
      y: snake[0].y + (direction === 'down' ? 1 : direction === 'up' ? -1 : 0)
    };

    const target = targets.find((item) => item.x === head.x && item.y === head.y);
    const willGrow = Boolean(target && target.correct);
    const bodyToCheck = willGrow ? snake : snake.slice(0, -1);

    if (
      head.x <= 0 || head.y <= 0 || head.x >= COLS - 1 || head.y >= ROWS - 1 ||
      bodyToCheck.some((part) => part.x === head.x && part.y === head.y)
    ) {
      finish('Du krockade! Du fick ' + score + ' poäng.');
      return;
    }

    snake.unshift(head);
    if (target) {
      if (target.correct) {
        score += 10;
        tickSpeed = Math.max(95, 180 - Math.floor(score / 50) * 10);
        scheduleTicks();
        messageEl.textContent = '¡Muy bien! ' + (gameLevels[selectedLevel].reverse ? target.swedish : target.spanish) + ' är rätt. +10 poäng och längre orm!';
      } else {
        score = Math.max(0, score - 5);
        snake.pop();
        messageEl.textContent = 'Inte riktigt! Rätt svar var ' + (gameLevels[selectedLevel].reverse ? currentWord.swedish : currentWord.spanish) + '. −5 poäng.';
      }
      scoreEl.textContent = 'Poäng: ' + score;
      nextQuestion();
    } else {
      snake.pop();
    }

    draw();
    if (updateClock() === 0) finish('Tiden är slut! Du fick ' + score + ' poäng.');
  }

  function togglePause() {
    if (!active) return;
    if (!paused) {
      paused = true;
      pausedAt = Date.now();
      window.clearInterval(timer);
      timer = null;
      pauseButton.textContent = 'Fortsätt';
      messageEl.textContent = 'Spelet är pausat. Tryck Fortsätt eller mellanslag för att spela vidare.';
      draw();
    } else {
      startedAt += Date.now() - pausedAt;
      paused = false;
      pauseButton.textContent = 'Pausa';
      messageEl.textContent = 'Spelet fortsätter!';
      scheduleTicks();
    }
  }

  function steer(newDirection) {
    if (!active) return;
    const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' };
    if (opposite[direction] !== newDirection) nextDirection = newDirection;
  }

  function begin() {
    words = getWordBank(selectedLevel);
    if (words.length < gameLevels[selectedLevel].targets) {
      messageEl.textContent = 'Det finns inte tillräckligt många ord för den här nivån ännu. Välj en lättare nivå.';
      return;
    }

    snake = [{ x: 14, y: 14 }, { x: 13, y: 14 }, { x: 12, y: 14 }];
    direction = 'right';
    nextDirection = 'right';
    score = 0;
    roundPaid = false;
    usedIds = new Set();
    scoreEl.textContent = 'Poäng: 0';
    startedAt = Date.now();
    active = true;
    paused = false;
    tickSpeed = 180;
    pauseButton.hidden = false;
    pauseButton.textContent = 'Pausa';
    startButton.hidden = true;
    messageEl.textContent = gameLevels[selectedLevel].reverse
      ? 'Styr mot det svenska ord som motsvarar den spanska ledtråden. Rätt svar ger +10 och växer ormen. Fel svar ger −5.'
      : 'Styr mot det spanska ord som betyder den svenska ledtråden. Rätt svar ger +10 och växer ormen. Fel svar ger −5.';
    nextQuestion();
    draw();
    updateClock();
    window.clearInterval(timer);
    timer = window.setInterval(tick, tickSpeed);
  }

  const keyDirections = {
    ArrowUp: 'up', w: 'up', W: 'up',
    ArrowDown: 'down', s: 'down', S: 'down',
    ArrowLeft: 'left', a: 'left', A: 'left',
    ArrowRight: 'right', d: 'right', D: 'right'
  };

  document.addEventListener('keydown', (event) => {
    if (panel.hidden || !active) return;
    if (event.code === 'Space' || event.key.toLowerCase() === 'p') {
      event.preventDefault();
      togglePause();
      return;
    }
    const newDirection = keyDirections[event.key];
    if (newDirection) {
      event.preventDefault();
      steer(newDirection);
    }
  });

  panel.querySelectorAll('[data-snake-dir]').forEach((button) => {
    button.addEventListener('click', () => steer(button.dataset.snakeDir));
  });

  const levelPicker = document.createElement('div');
  levelPicker.className = 'snake-level-picker';
  levelPicker.innerHTML = '<div class="snake-level-head"><strong>Välj nivå</strong><span>Webbplatsens egna träningssteg</span></div><div class="snake-level-buttons" role="group" aria-label="Välj svårighetsgrad">' +
    Object.entries(gameLevels).map(([id, level]) => '<button type="button" class="snake-level-button" data-snake-level="' + id + '" aria-pressed="' + String(id === selectedLevel) + '">' + level.label + ' · ' + level.targets + ' ord</button>').join('') +
    '</div><p class="snake-level-outcome" id="snake-level-outcome">' + gameLevels[selectedLevel].outcome + '</p>';
  panel.querySelector('.board-frame').before(levelPicker);
  const levelStyle = document.createElement('style');
  levelStyle.textContent = '.snake-game{width:min(1900px,calc(100vw - 32px))}.snake-game .board-frame{width:100%}.snake-game .board-frame #snake-board{width:100%;min-width:0}.snake-level-picker{margin:0 0 14px;padding:15px 17px;border:1px solid var(--line);border-radius:15px;background:#faf8f1}.snake-level-head{display:flex;justify-content:space-between;gap:12px;align-items:center}.snake-level-head span{font-size:.82rem;color:var(--muted)}.snake-level-buttons{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px}.snake-level-button{padding:10px 8px;border:1px solid #e9e3d8;border-radius:11px;background:#fffefa;color:var(--ink);font:inherit;font-weight:750;cursor:pointer}.snake-level-button[aria-pressed=true]{border-color:var(--green);background:#e8f0e3;color:var(--green);box-shadow:inset 0 0 0 1px var(--green)}.snake-level-button:disabled{opacity:.55;cursor:not-allowed}.snake-level-outcome{margin:10px 0 0;color:var(--muted);font-size:.9rem}@media(max-width:720px){.snake-level-buttons{grid-template-columns:1fr 1fr}.snake-level-head{align-items:flex-start;flex-direction:column}.snake-game{width:calc(100vw - 24px)}}';
  document.head.appendChild(levelStyle);
  levelPicker.addEventListener('click', (event) => {
    const button = event.target.closest('[data-snake-level]');
    if (!button || active) return;
    selectedLevel = button.dataset.snakeLevel;
    levelPicker.querySelectorAll('[data-snake-level]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    levelPicker.querySelector('#snake-level-outcome').textContent = gameLevels[selectedLevel].outcome;
    messageEl.textContent = 'Nivån ' + gameLevels[selectedLevel].label + ' är vald. Starta när du är redo.';
  });
  const syncLevelButtons = () => levelPicker.querySelectorAll('[data-snake-level]').forEach((button) => { button.disabled = active; });
  const levelObserver = new MutationObserver(syncLevelButtons);
  levelObserver.observe(startButton, { attributes: true, attributeFilter: ['hidden'] });
  renderProfile();
  startButton.addEventListener('click', begin);
  restartButton.addEventListener('click', begin);
  pauseButton.addEventListener('click', togglePause);

  document.querySelectorAll('.game-launcher').forEach((launcher) => {
    launcher.addEventListener('click', () => {
      window.setTimeout(() => {
        if (panel.hidden && active && !paused) togglePause();
      }, 0);
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && active && !paused) togglePause();
  });

  if (window.location.hash === '#snake-espanol') {
    window.addEventListener('load', () => {
      const launcher = document.getElementById('snake-espanol');
      if (launcher) launcher.click();
    }, { once: true });
  }
})();