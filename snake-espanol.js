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

  const COLS = 48;
  const ROWS = 28;
  const CELL = 30;
  const ROUND_SECONDS = 120;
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

  function getWordBank() {
    try {
      return window.HolaWordBank.getWords({ level: 'A1' })
        .filter((entry) => entry.swedish && entry.spanish && entry.spanish.length < 15);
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

    const alternatives = shuffle(words.filter((entry) =>
      entry.id !== currentWord.id &&
      entry.spanish.toLocaleLowerCase('es') !== currentWord.spanish.toLocaleLowerCase('es')
    )).slice(0, 2);

    const choices = shuffle([
      { ...currentWord, correct: true },
      ...alternatives.map((entry) => ({ ...entry, correct: false }))
    ]);

    const reserved = [];
    targets = choices.map((entry) => {
      const point = randomFreeCell(reserved);
      if (point) reserved.push(point);
      return { ...entry, ...point };
    }).filter((entry) => Number.isInteger(entry.x) && Number.isInteger(entry.y));

    promptEl.textContent = 'Vad heter ”' + currentWord.swedish + '” på spanska?';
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
      ctx.fillStyle = '#d5dfc9';
      ctx.fillRect(target.x * CELL + 1, target.y * CELL + 1, CELL - 2, CELL - 2);
      ctx.fillStyle = '#20291f';
      ctx.font = 'bold 13px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const label = target.spanish.length > 12 ? target.spanish.slice(0, 11) + '…' : target.spanish;
      ctx.fillText(label, target.x * CELL + CELL / 2, target.y * CELL + CELL / 2);
    });

    snake.forEach((part, index) => {
      ctx.fillStyle = index === 0 ? '#285c43' : '#86a77f';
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
        messageEl.textContent = '¡Muy bien! ' + target.spanish + ' är rätt. +10 poäng och längre orm!';
      } else {
        score = Math.max(0, score - 5);
        snake.pop();
        messageEl.textContent = 'Inte riktigt! Rätt svar var ' + currentWord.spanish + '. −5 poäng.';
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
    words = getWordBank();
    if (words.length < 3) {
      messageEl.textContent = 'Ordlistan kunde inte laddas. Ladda om sidan och försök igen.';
      return;
    }

    snake = [{ x: 14, y: 14 }, { x: 13, y: 14 }, { x: 12, y: 14 }];
    direction = 'right';
    nextDirection = 'right';
    score = 0;
    usedIds = new Set();
    scoreEl.textContent = 'Poäng: 0';
    startedAt = Date.now();
    active = true;
    paused = false;
    tickSpeed = 180;
    pauseButton.hidden = false;
    pauseButton.textContent = 'Pausa';
    startButton.hidden = true;
    messageEl.textContent = 'Styr mot det spanska ord som betyder det svenska ordet. Rätt svar ger +10 och växer ormen. Fel svar ger −5.';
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