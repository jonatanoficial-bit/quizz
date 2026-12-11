(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const STORAGE = {
    players: 'quizArena.players.v1',
    settings: 'quizArena.settings.v1',
    ranking: 'quizArena.ranking.v1',
    sound: 'quizArena.sound.v1'
  };
  const DIFFICULTIES = ['facil', 'intermediario', 'avancado'];
  const DIFFICULTY_NAMES = { facil: 'Fácil', intermediario: 'Intermediário', avancado: 'Avançado' };
  const LETTERS = ['A', 'B', 'C', 'D'];
  const AVATARS = [
    { id: 'f-sun', label: 'Garota dourada', gender: 'Feminino', skin: '#f2c7a5', hair: '#d59a36', style: 'long', shirt: '#ff7c86', accent: '#ffe08a' },
    { id: 'f-curl', label: 'Garota cacheada', gender: 'Feminino', skin: '#9b5c3f', hair: '#211714', style: 'curl', shirt: '#8c70f2', accent: '#ffd1a8' },
    { id: 'f-puff', label: 'Garota black power', gender: 'Feminino', skin: '#633a2b', hair: '#171112', style: 'puff', shirt: '#ffb347', accent: '#f9d7c2' },
    { id: 'f-braid', label: 'Garota trancinhas', gender: 'Feminino', skin: '#c58a62', hair: '#3a201a', style: 'braid', shirt: '#39c6ad', accent: '#ffe0b5' },
    { id: 'f-bob', label: 'Garota ruiva', gender: 'Feminino', skin: '#f0c7a7', hair: '#a9472e', style: 'bob', shirt: '#f06c9b', accent: '#ffe7a3' },
    { id: 'f-olive', label: 'Garota ondulada', gender: 'Feminino', skin: '#d6a17b', hair: '#34231c', style: 'wave', shirt: '#56a8f5', accent: '#fce0b9' },
    { id: 'm-urban', label: 'Garoto urbano', gender: 'Masculino', skin: '#f0c7a5', hair: '#4b2b1c', style: 'short', shirt: '#4e9ef5', accent: '#ffe4a5' },
    { id: 'm-curly', label: 'Garoto cacheado', gender: 'Masculino', skin: '#a96a4b', hair: '#241813', style: 'curl', shirt: '#ff8c52', accent: '#fbd2ad' },
    { id: 'm-afro', label: 'Garoto afro', gender: 'Masculino', skin: '#633b2d', hair: '#171112', style: 'puff', shirt: '#44c9a5', accent: '#f4c7a3' },
    { id: 'm-wave', label: 'Garoto ondulado', gender: 'Masculino', skin: '#d7a17d', hair: '#5a3929', style: 'wave', shirt: '#9477f2', accent: '#ffe3b4' },
    { id: 'm-fade', label: 'Garoto fade', gender: 'Masculino', skin: '#8a5138', hair: '#171311', style: 'fade', shirt: '#ef6b80', accent: '#fbd4b1' },
    { id: 'm-glass', label: 'Garoto de oculos', gender: 'Masculino', skin: '#f2c7a5', hair: '#8b5735', style: 'glasses', shirt: '#e2a63b', accent: '#ffe5b8' }
  ];

  const defaultSettings = {
    difficulty: 'intermediario',
    questionSeconds: 20,
    matchMinutes: 5,
    questionCount: 10,
    subjects: (window.QUIZ_SUBJECTS || []).map(subject => subject.name)
  };

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (_) { return fallback; }
  }
  function writeStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (_) { showToast('Não foi possível salvar neste navegador.'); }
  }
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }
  function makeId() { return 'p-' + Math.random().toString(36).slice(2, 9); }
  function avatarById(id) { return AVATARS.find(avatar => avatar.id === id) || AVATARS[0]; }

  function avatarSVG(id, extraClass = '') {
    const a = avatarById(id);
    const skin = a.skin, hair = a.hair, shirt = a.shirt;
    let hairBack = '';
    let hairFront = '';
    if (a.style === 'long') {
      hairBack = `<path d="M18 34 Q13 5 40 5 Q68 6 63 39 L61 69 Q54 76 51 58 L29 58 Q25 77 18 68Z" fill="${hair}"/>`;
      hairFront = `<path d="M19 30 Q19 7 41 8 Q60 7 62 29 Q51 19 41 22 Q30 18 19 30Z" fill="${hair}"/>`;
    } else if (a.style === 'curl' || a.style === 'puff') {
      const puff = a.style === 'puff';
      hairBack = puff
        ? `<circle cx="40" cy="22" r="23" fill="${hair}"/><circle cx="22" cy="28" r="10" fill="${hair}"/><circle cx="58" cy="28" r="10" fill="${hair}"/>`
        : `<path d="M16 34 Q13 8 40 7 Q67 8 64 36 L60 48 Q54 15 40 17 Q24 15 20 48Z" fill="${hair}"/>`;
      hairFront = `<path d="M18 29 Q16 10 31 11 Q37 2 45 11 Q59 7 62 28 Q53 23 48 28 Q40 20 34 29 Q25 22 18 29Z" fill="${hair}"/>`;
    } else if (a.style === 'braid') {
      hairBack = `<path d="M17 30 Q17 8 40 8 Q63 8 63 31 L59 59 L54 68 L50 51 L29 51 L25 68 L20 58Z" fill="${hair}"/><path d="M19 39 Q9 48 17 64 M61 39 Q71 48 63 64" stroke="${hair}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
      hairFront = `<path d="M18 28 Q21 8 41 10 Q58 8 62 28 Q51 21 44 26 Q34 19 27 28Z" fill="${hair}"/>`;
    } else if (a.style === 'bob') {
      hairBack = `<path d="M17 32 Q17 7 40 7 Q64 7 64 33 L62 58 Q55 66 53 48 L27 48 Q25 66 18 58Z" fill="${hair}"/>`;
      hairFront = `<path d="M18 29 Q18 8 40 8 Q61 8 62 29 Q49 20 42 23 Q28 18 18 29Z" fill="${hair}"/>`;
    } else if (a.style === 'wave') {
      hairBack = `<path d="M17 33 Q13 7 40 7 Q67 7 63 36 L59 58 Q54 64 51 48 L28 48 Q25 64 20 58Z" fill="${hair}"/>`;
      hairFront = `<path d="M18 30 Q18 7 40 8 Q61 7 62 28 Q54 18 48 24 Q37 13 29 27Z" fill="${hair}"/>`;
    } else if (a.style === 'fade') {
      hairBack = `<path d="M20 29 Q20 10 40 10 Q60 10 60 29 L55 32 L25 32Z" fill="${hair}"/>`;
      hairFront = `<path d="M20 28 Q21 9 40 10 Q59 9 60 28 Q49 24 42 25 Q31 20 20 28Z" fill="${hair}"/>`;
    } else {
      hairBack = `<path d="M18 31 Q18 8 40 8 Q62 8 62 31 L58 43 L22 43Z" fill="${hair}"/>`;
      hairFront = `<path d="M19 29 Q19 8 40 9 Q60 8 61 28 Q50 23 42 25 Q30 18 19 29Z" fill="${hair}"/>`;
    }
    const glasses = a.style === 'glasses' ? '<g fill="none" stroke="#382b32" stroke-width="2.5"><rect x="24" y="31" width="13" height="9" rx="3"/><rect x="43" y="31" width="13" height="9" rx="3"/><path d="M37 35h6"/></g>' : '';
    const female = a.gender === 'Feminino';
    const accessory = female ? `<path d="M24 17 Q40 7 56 17" fill="none" stroke="${a.accent}" stroke-width="4" stroke-linecap="round"/>` : '';
    return `<svg class="avatar-svg ${extraClass}" viewBox="0 0 80 80" role="img" aria-label="${escapeHTML(a.label)}"><circle cx="40" cy="40" r="39" fill="${a.accent}" opacity=".25"/><path d="M11 80 Q14 58 31 56 L49 56 Q67 58 69 80Z" fill="${shirt}"/><path d="M32 51h16v12H32z" fill="${skin}"/>${hairBack}<ellipse cx="40" cy="36" rx="19" ry="22" fill="${skin}"/><ellipse cx="21" cy="37" rx="3.5" ry="6" fill="${skin}"/><ellipse cx="59" cy="37" rx="3.5" ry="6" fill="${skin}"/>${hairFront}${accessory}<path d="M30 35h4 M46 35h4" stroke="#35252a" stroke-width="2.3" stroke-linecap="round"/><circle cx="32" cy="38" r="1.5" fill="#35252a"/><circle cx="48" cy="38" r="1.5" fill="#35252a"/><path d="M40 39l-2 5h4" stroke="#a66e58" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M34 48 Q40 53 46 48" stroke="#8b4145" stroke-width="2" fill="none" stroke-linecap="round"/>${glasses}</svg>`;
  }

  let settings = { ...defaultSettings, ...readStorage(STORAGE.settings, {}) };
  settings.subjects = Array.isArray(settings.subjects) ? settings.subjects.filter(name => (window.QUIZ_SUBJECTS || []).some(s => s.name === name)) : defaultSettings.subjects.slice();
  if (!settings.subjects.length) settings.subjects = defaultSettings.subjects.slice();
  let players = readStorage(STORAGE.players, null);
  if (!Array.isArray(players) || !players.length) players = [{ id: makeId(), name: 'Jogador 1', avatarId: 'f-sun' }];
  players = players.slice(0, 6).map((player, index) => ({ id: player.id || makeId(), name: String(player.name || `Jogador ${index + 1}`).slice(0, 16), avatarId: avatarById(player.avatarId).id }));
  let ranking = readStorage(STORAGE.ranking, {});
  let soundOn = readStorage(STORAGE.sound, true) !== false;
  let game = null;
  let editingPlayerId = null;
  let toastTimeout = null;
  let audioContext = null;

  function savePlayers() { writeStorage(STORAGE.players, players); }
  function saveSettings() { writeStorage(STORAGE.settings, settings); }
  function showToast(message) {
    const toast = $('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
  }
  function playSound(type) {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioContext = audioContext || new AudioCtx();
      if (audioContext.state === 'suspended') audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.connect(gain); gain.connect(audioContext.destination);
      const now = audioContext.currentTime;
      oscillator.type = 'sine';
      if (type === 'good') {
        oscillator.frequency.setValueAtTime(620, now);
        oscillator.frequency.setValueAtTime(820, now + .09);
        oscillator.frequency.setValueAtTime(1040, now + .18);
      } else if (type === 'bad') {
        oscillator.frequency.setValueAtTime(260, now);
        oscillator.frequency.setValueAtTime(180, now + .12);
      } else {
        oscillator.frequency.setValueAtTime(440, now);
      }
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.exponentialRampToValueAtTime(.11, now + .025);
      gain.gain.exponentialRampToValueAtTime(.0001, now + .32);
      oscillator.start(now); oscillator.stop(now + .34);
    } catch (_) { /* audio e opcional */ }
  }
  function showScreen(name) {
    ['lobbyScreen', 'gameScreen', 'resultsScreen'].forEach(id => $(id).classList.toggle('active', id === name));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderPlayers() {
    $('playerCount').textContent = `${players.length} / 6`;
    $('playersList').innerHTML = players.map((player, index) => `
      <div class="player-card" data-player-id="${escapeHTML(player.id)}">
        <span class="player-number">${String(index + 1).padStart(2, '0')}</span>
        <button class="player-avatar-button" type="button" data-edit-avatar="${escapeHTML(player.id)}" aria-label="Trocar avatar de ${escapeHTML(player.name)}">${avatarSVG(player.avatarId)}</button>
        <div class="player-card-info"><input class="player-name-input" data-player-name="${escapeHTML(player.id)}" maxlength="16" value="${escapeHTML(player.name)}" aria-label="Nome do jogador ${index + 1}"><small>JOGADOR ${String(index + 1).padStart(2, '0')}</small></div>
        ${players.length > 1 ? `<button class="remove-player" type="button" data-remove-player="${escapeHTML(player.id)}" aria-label="Remover ${escapeHTML(player.name)}">×</button>` : '<span class="player-ready">✓</span>'}
      </div>`).join('');
    $('addPlayerButton').disabled = players.length >= 6;
    $('newPlayerName').disabled = players.length >= 6;
    $('addPlayerButton').textContent = players.length >= 6 ? 'LIMITE ATINGIDO' : '+ ADICIONAR';
    $('newPlayerName').placeholder = players.length >= 6 ? 'Máximo de 6 jogadores' : 'Nome do jogador...';
    savePlayers();
  }

  function renderQuickSettings() {
    $('difficultySummary').textContent = DIFFICULTY_NAMES[settings.difficulty] || 'Intermediário';
    $('questionTimeSummary').textContent = `${settings.questionSeconds} segundos`;
    $('subjectSummary').textContent = `${settings.subjects.length} ${settings.subjects.length === 1 ? 'matéria' : 'matérias'}`;
  }

  function sortedRanking() {
    return Object.values(ranking).sort((a, b) => (b.wins - a.wins) || (b.pointsTotal - a.pointsTotal) || (b.bestScore - a.bestScore) || a.name.localeCompare(b.name, 'pt-BR'));
  }
  function renderLeaderboard() {
    const list = sortedRanking().slice(0, 5);
    if (!list.length) {
      $('lobbyLeaderboard').innerHTML = `<div class="empty-ranking"><div class="empty-trophy">🏆</div><div><strong>O topo está esperando por você.</strong><span>Jogue sua primeira partida para inaugurar o ranking!</span></div><span class="empty-arrow">↗</span></div>`;
      return;
    }
    $('lobbyLeaderboard').innerHTML = list.map((item, index) => `
      <div class="leaderboard-row ${index === 0 ? 'rank-first' : ''}"><span class="rank-position">${String(index + 1).padStart(2, '0')}</span><span class="leader-avatar">${avatarSVG(item.avatarId)}</span><div class="leader-name"><strong>${escapeHTML(item.name)}</strong><small>${item.wins} ${item.wins === 1 ? 'vitória' : 'vitórias'} · ${item.games} ${item.games === 1 ? 'partida' : 'partidas'}</small></div><strong class="leader-points">${Number(item.pointsTotal || 0).toLocaleString('pt-BR')} <small>PTS</small></strong>${index === 0 ? '<span class="leader-crown">♛</span>' : ''}</div>`).join('');
  }

  function openSettings() {
    $('questionTimeSelect').value = String(settings.questionSeconds);
    $('matchTimeSelect').value = String(settings.matchMinutes);
    $('questionCountSelect').value = String(settings.questionCount);
    document.querySelectorAll('[data-difficulty]').forEach(button => button.classList.toggle('selected', button.dataset.difficulty === settings.difficulty));
    renderSubjectOptions(settings.subjects);
    $('modalBackdrop').hidden = false;
    document.body.classList.add('modal-open');
  }
  function closeSettings() {
    $('modalBackdrop').hidden = true;
    document.body.classList.remove('modal-open');
  }
  function renderSubjectOptions(selected) {
    const all = window.QUIZ_SUBJECTS || [];
    $('subjectGrid').innerHTML = all.map(subject => `
      <button class="subject-option ${selected.includes(subject.name) ? 'selected' : ''}" type="button" data-subject="${escapeHTML(subject.name)}" aria-pressed="${selected.includes(subject.name)}"><span class="subject-option-icon">${subject.icon}</span><span>${escapeHTML(subject.name)}</span><i>${selected.includes(subject.name) ? '✓' : '+'}</i></button>`).join('');
    $('selectedSubjectsCount').textContent = `${selected.length} de ${all.length} selecionadas`;
  }
  function selectedFromGrid() {
    return [...document.querySelectorAll('.subject-option.selected')].map(button => button.dataset.subject);
  }
  function saveSettingsFromModal() {
    const chosen = selectedFromGrid();
    if (!chosen.length) { showToast('Selecione pelo menos uma matéria.'); return; }
    settings = {
      difficulty: document.querySelector('[data-difficulty].selected')?.dataset.difficulty || 'intermediario',
      questionSeconds: Number($('questionTimeSelect').value),
      matchMinutes: Number($('matchTimeSelect').value),
      questionCount: Number($('questionCountSelect').value),
      subjects: chosen
    };
    saveSettings(); renderQuickSettings(); closeSettings(); showToast('Configurações salvas!');
  }

  function openAvatarPicker(playerId) {
    editingPlayerId = playerId;
    const player = players.find(item => item.id === playerId);
    if (!player) return;
    $('avatarGrid').innerHTML = AVATARS.map(avatar => `
      <button class="avatar-choice ${player.avatarId === avatar.id ? 'selected' : ''}" type="button" data-avatar-choice="${avatar.id}"><span class="avatar-choice-art">${avatarSVG(avatar.id)}</span><strong>${escapeHTML(avatar.label)}</strong><small>${avatar.gender}</small>${player.avatarId === avatar.id ? '<i>✓</i>' : ''}</button>`).join('');
    $('avatarBackdrop').hidden = false;
    document.body.classList.add('modal-open');
  }
  function closeAvatarPicker() {
    $('avatarBackdrop').hidden = true;
    document.body.classList.remove('modal-open');
    editingPlayerId = null;
  }

  function shuffle(array) {
    const result = array.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function formatTime(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
  }
  function clearGameTimers() {
    if (!game) return;
    clearInterval(game.questionInterval);
    clearInterval(game.matchInterval);
    clearTimeout(game.advanceTimeout);
    game.questionInterval = null;
    game.matchInterval = null;
    game.advanceTimeout = null;
  }
  function startGame() {
    if (!players.length) { showToast('Adicione pelo menos um jogador.'); return; }
    const bank = (window.QUIZ_SUBJECTS || []).filter(subject => settings.subjects.includes(subject.name)).flatMap(subject => subject.questions).filter(question => question.difficulty === settings.difficulty);
    if (!bank.length) { showToast('Não há perguntas para essa combinação. Confira as configurações.'); return; }
    const questionQueue = shuffle(bank);
    const maxQuestions = settings.matchMinutes > 0 ? questionQueue.length : Math.min(settings.questionCount, questionQueue.length);
    game = {
      players: players.map(player => ({ ...player, score: 0, correct: 0, wrong: 0, streak: 0, bestStreak: 0 })),
      queue: questionQueue,
      maxQuestions,
      questionsAnswered: 0,
      currentPlayerIndex: 0,
      currentQuestion: null,
      questionRemaining: settings.questionSeconds,
      matchRemaining: settings.matchMinutes * 60,
      questionInterval: null,
      matchInterval: null,
      advanceTimeout: null,
      locked: false,
      finished: false
    };
    $('matchClockWrap').hidden = settings.matchMinutes === 0;
    showScreen('gameScreen');
    renderScoreboard();
    startMatchClock();
    showNextQuestion();
  }
  function startMatchClock() {
    if (!game || settings.matchMinutes === 0) return;
    $('matchClock').textContent = formatTime(game.matchRemaining);
    game.matchInterval = setInterval(() => {
      if (!game || game.finished) return;
      game.matchRemaining -= 1;
      $('matchClock').textContent = formatTime(game.matchRemaining);
      $('matchClockWrap').classList.toggle('urgent', game.matchRemaining <= 30);
      if (game.matchRemaining <= 0) {
        clearGameTimers();
        endGame(true);
      }
    }, 1000);
  }
  function showNextQuestion() {
    if (!game || game.finished) return;
    if (settings.matchMinutes === 0 && game.questionsAnswered >= game.maxQuestions) { endGame(false); return; }
    if (!game.queue.length) { endGame(false); return; }
    game.locked = false;
    game.currentQuestion = game.queue.shift();
    game.questionsAnswered += 1;
    game.questionRemaining = settings.questionSeconds;
    const question = game.currentQuestion;
    const current = game.players[game.currentPlayerIndex];
    $('questionCategory').textContent = `${question.icon} ${question.subject.toUpperCase()}`;
    $('questionDifficulty').textContent = question.difficultyLabel.toUpperCase();
    $('questionNumber').textContent = `PERGUNTA ${String(game.questionsAnswered).padStart(2, '0')}`;
    $('turnAvatar').innerHTML = avatarSVG(current.avatarId);
    $('turnPlayerName').textContent = current.name;
    $('turnStrip').classList.remove('turn-changing');
    $('streakPill').innerHTML = `🔥 <span>${current.streak}</span> sequência`;
    $('questionText').textContent = question.question;
    $('answersGrid').innerHTML = question.options.map((option, index) => `
      <button class="answer-option" type="button" data-answer="${index}"><span class="answer-letter">${LETTERS[index]}</span><span class="answer-text">${escapeHTML(option)}</span><span class="answer-indicator"></span></button>`).join('');
    $('feedbackPanel').hidden = true;
    $('answersGrid').classList.remove('answers-locked');
    $('questionFootRight').textContent = '+100 PONTOS POR ACERTO';
    $('progressText').textContent = `${String(game.questionsAnswered).padStart(2, '0')} / ${String(game.maxQuestions).padStart(2, '0')}`;
    $('matchProgress').style.width = `${Math.min(100, (game.questionsAnswered - 1) / game.maxQuestions * 100)}%`;
    updateQuestionTimer();
    clearInterval(game.questionInterval);
    game.questionInterval = setInterval(() => {
      if (!game || game.locked || game.finished) return;
      game.questionRemaining -= 1;
      updateQuestionTimer();
      if (game.questionRemaining <= 0) handleAnswer(null, true);
    }, 1000);
    renderScoreboard();
  }
  function updateQuestionTimer() {
    if (!game) return;
    const total = settings.questionSeconds;
    const remaining = Math.max(0, game.questionRemaining);
    $('questionTimer').textContent = remaining;
    const circumference = 2 * Math.PI * 43;
    const progress = total ? remaining / total : 0;
    $('timerProgress').style.strokeDasharray = `${circumference} ${circumference}`;
    $('timerProgress').style.strokeDashoffset = `${circumference * (1 - progress)}`;
    $('timerRing').classList.toggle('timer-low', remaining <= Math.min(5, Math.ceil(total * .25)));
  }
  function handleAnswer(index, timedOut = false) {
    if (!game || game.locked || game.finished) return;
    game.locked = true;
    clearInterval(game.questionInterval);
    const question = game.currentQuestion;
    const player = game.players[game.currentPlayerIndex];
    const isCorrect = !timedOut && index === question.answer;
    const answerButtons = [...document.querySelectorAll('.answer-option')];
    answerButtons.forEach((button, buttonIndex) => {
      button.disabled = true;
      if (buttonIndex === question.answer) button.classList.add('answer-correct');
      if (buttonIndex === index && !isCorrect) button.classList.add('answer-wrong');
    });
    $('answersGrid').classList.add('answers-locked');
    $('feedbackPanel').hidden = false;
    if (isCorrect) {
      const timeBonus = Math.max(0, Math.floor(game.questionRemaining * 3));
      player.streak += 1;
      player.bestStreak = Math.max(player.bestStreak, player.streak);
      const streakBonus = player.streak > 0 && player.streak % 3 === 0 ? 50 : 0;
      const earned = 100 + timeBonus + streakBonus;
      player.score += earned;
      player.correct += 1;
      $('feedbackPanel').className = 'feedback-panel feedback-good';
      $('feedbackSymbol').textContent = '✓';
      $('feedbackTitle').textContent = player.streak % 3 === 0 ? 'Sequência imparável!' : 'Mandou bem!';
      $('feedbackText').textContent = `${question.explanation} ${streakBonus ? 'Bônus de sequência: +50 pontos! ' : ''}Você continua na vez.`;
      $('feedbackPoints').textContent = `+${earned}`;
      playSound('good');
    } else {
      player.streak = 0;
      player.wrong += 1;
      const nextIndex = (game.currentPlayerIndex + 1) % game.players.length;
      const nextPlayer = game.players[nextIndex];
      $('feedbackPanel').className = 'feedback-panel feedback-bad';
      $('feedbackSymbol').textContent = timedOut ? '⌛' : '×';
      $('feedbackTitle').textContent = timedOut ? 'O tempo acabou!' : 'Quase! Dessa vez não foi.';
      $('feedbackText').textContent = `${question.explanation} ${game.players.length > 1 ? `A vez agora é de ${nextPlayer.name}.` : 'Respire e tente a próxima!'}`;
      $('feedbackPoints').textContent = '0 PTS';
      playSound('bad');
      game.currentPlayerIndex = nextIndex;
      $('turnStrip').classList.add('turn-changing');
    }
    $('streakPill').innerHTML = `🔥 <span>${player.streak}</span> sequência`;
    renderScoreboard();
    $('matchProgress').style.width = `${Math.min(100, game.questionsAnswered / game.maxQuestions * 100)}%`;
    game.advanceTimeout = setTimeout(() => {
      if (!game || game.finished) return;
      if (settings.matchMinutes === 0 && game.questionsAnswered >= game.maxQuestions) endGame(false);
      else showNextQuestion();
    }, isCorrect ? 1550 : 2100);
  }

  function renderScoreboard() {
    if (!game) return;
    const ordered = game.players.map((player, index) => ({ ...player, originalIndex: index })).sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex);
    $('gameScoreboard').innerHTML = ordered.map((player, index) => `
      <div class="scoreboard-row ${player.originalIndex === game.currentPlayerIndex ? 'is-current' : ''}"><span class="score-rank">${index + 1}</span><span class="score-avatar">${avatarSVG(player.avatarId)}</span><div class="score-player-name"><strong>${escapeHTML(player.name)}</strong><small>${player.originalIndex === game.currentPlayerIndex ? 'NA VEZ' : `${player.correct} ACERTOS`}</small></div><strong class="score-value">${player.score.toLocaleString('pt-BR')}</strong></div>`).join('');
  }

  function recordGame() {
    if (!game) return;
    const maxScore = Math.max(...game.players.map(player => player.score));
    const winners = game.players.filter(player => player.score === maxScore);
    game.players.forEach(player => {
      const key = player.name.trim().toLocaleLowerCase('pt-BR');
      if (!key) return;
      const current = ranking[key] || { name: player.name, avatarId: player.avatarId, pointsTotal: 0, wins: 0, games: 0, bestScore: 0, correct: 0, wrong: 0, bestStreak: 0 };
      current.name = player.name;
      current.avatarId = player.avatarId;
      current.pointsTotal += player.score;
      current.wins += winners.includes(player) ? 1 : 0;
      current.games += 1;
      current.bestScore = Math.max(current.bestScore, player.score);
      current.correct += player.correct;
      current.wrong += player.wrong;
      current.bestStreak = Math.max(current.bestStreak, player.bestStreak);
      current.lastPlayed = new Date().toISOString();
      ranking[key] = current;
    });
    writeStorage(STORAGE.ranking, ranking);
  }

  function endGame(timeExpired) {
    if (!game || game.finished) return;
    game.finished = true;
    clearGameTimers();
    recordGame();
    const ordered = game.players.slice().sort((a, b) => b.score - a.score || b.correct - a.correct);
    const winners = ordered.filter(player => player.score === ordered[0].score);
    $('resultsTitle').textContent = winners.length > 1 ? 'Temos um empate na arena!' : `${ordered[0].name} dominou a arena!`;
    $('resultsSubtitle').textContent = timeExpired ? 'O tempo total acabou. Veja quem somou mais pontos!' : 'A partida terminou. Confira o placar e comemore!';
    const podium = ordered.slice(0, Math.min(3, ordered.length));
    const podiumOrder = podium.length >= 3 ? [podium[1], podium[0], podium[2]] : podium;
    $('podiumWrap').innerHTML = podiumOrder.map(player => {
      const place = ordered.indexOf(player) + 1;
      return `<div class="podium-card place-${place}"><div class="podium-crown">${place === 1 ? '♛' : place === 2 ? '✦' : '★'}</div><div class="podium-avatar">${avatarSVG(player.avatarId)}</div><strong>${escapeHTML(player.name)}</strong><span class="podium-score">${player.score.toLocaleString('pt-BR')} <small>PTS</small></span><div class="podium-block"><b>${place === 1 ? '1º LUGAR' : place === 2 ? '2º LUGAR' : '3º LUGAR'}</b></div></div>`;
    }).join('');
    $('resultsRows').innerHTML = ordered.map((player, index) => `<div class="result-row"><span class="result-place">${String(index + 1).padStart(2, '0')}</span><span class="result-avatar">${avatarSVG(player.avatarId)}</span><div class="result-player"><strong>${escapeHTML(player.name)}</strong><small>${player.correct} acertos · ${player.wrong} erros · melhor sequência ${player.bestStreak}</small></div><strong class="result-score">${player.score.toLocaleString('pt-BR')} <small>PTS</small></strong>${index === 0 ? '<span class="result-winner">CAMPEAO</span>' : ''}</div>`).join('');
    renderLeaderboard();
    showScreen('resultsScreen');
    playSound('good');
  }

  function quitGame() {
    if (!game || game.finished) { showScreen('lobbyScreen'); return; }
    if (!window.confirm('Deseja sair da partida? O resultado atual não será salvo no ranking.')) return;
    clearGameTimers(); game.finished = true; game = null; showScreen('lobbyScreen');
  }

  $('addPlayerForm').addEventListener('submit', event => {
    event.preventDefault();
    if (players.length >= 6) { showToast('A arena permite até 6 jogadores.'); return; }
    const name = $('newPlayerName').value.trim();
    if (!name) { showToast('Digite o nome do jogador.'); $('newPlayerName').focus(); return; }
    if (players.some(player => player.name.trim().toLocaleLowerCase('pt-BR') === name.toLocaleLowerCase('pt-BR'))) { showToast('Esse nome já está na partida.'); return; }
    const used = new Set(players.map(player => player.avatarId));
    const avatar = AVATARS.find(item => !used.has(item.id)) || AVATARS[players.length % AVATARS.length];
    players.push({ id: makeId(), name: name.slice(0, 16), avatarId: avatar.id });
    $('newPlayerName').value = '';
    renderPlayers(); playSound('tap');
  });
  $('playersList').addEventListener('change', event => {
    const input = event.target.closest('[data-player-name]');
    if (!input) return;
    const player = players.find(item => item.id === input.dataset.playerName);
    if (!player) return;
    const name = input.value.trim();
    if (!name) { input.value = player.name; showToast('O nome não pode ficar vazio.'); return; }
    if (players.some(item => item.id !== player.id && item.name.toLocaleLowerCase('pt-BR') === name.toLocaleLowerCase('pt-BR'))) { input.value = player.name; showToast('Cada jogador precisa de um nome diferente.'); return; }
    player.name = name.slice(0, 16); savePlayers(); renderPlayers();
  });
  $('playersList').addEventListener('click', event => {
    const avatarButton = event.target.closest('[data-edit-avatar]');
    const removeButton = event.target.closest('[data-remove-player]');
    if (avatarButton) openAvatarPicker(avatarButton.dataset.editAvatar);
    if (removeButton) {
      players = players.filter(player => player.id !== removeButton.dataset.removePlayer);
      renderPlayers();
    }
  });
  $('avatarGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-avatar-choice]');
    if (!button || !editingPlayerId) return;
    const player = players.find(item => item.id === editingPlayerId);
    if (player) { player.avatarId = button.dataset.avatarChoice; savePlayers(); renderPlayers(); }
    closeAvatarPicker();
  });

  $('settingsButton').addEventListener('click', openSettings);
  $('openSettings').addEventListener('click', openSettings);
  $('closeSettings').addEventListener('click', closeSettings);
  $('cancelSettings').addEventListener('click', closeSettings);
  $('modalBackdrop').addEventListener('click', event => { if (event.target === $('modalBackdrop')) closeSettings(); });
  $('closeAvatar').addEventListener('click', closeAvatarPicker);
  $('avatarBackdrop').addEventListener('click', event => { if (event.target === $('avatarBackdrop')) closeAvatarPicker(); });
  $('difficultyOptions').addEventListener('click', event => {
    const button = event.target.closest('[data-difficulty]');
    if (!button) return;
    document.querySelectorAll('[data-difficulty]').forEach(item => item.classList.toggle('selected', item === button));
  });
  $('subjectGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-subject]');
    if (!button) return;
    button.classList.toggle('selected');
    button.setAttribute('aria-pressed', String(button.classList.contains('selected')));
    button.querySelector('i').textContent = button.classList.contains('selected') ? '✓' : '+';
    $('selectedSubjectsCount').textContent = `${document.querySelectorAll('.subject-option.selected').length} de ${(window.QUIZ_SUBJECTS || []).length} selecionadas`;
  });
  $('selectAllSubjects').addEventListener('click', () => renderSubjectOptions((window.QUIZ_SUBJECTS || []).map(subject => subject.name)));
  $('clearSubjects').addEventListener('click', () => renderSubjectOptions([]));
  $('saveSettings').addEventListener('click', saveSettingsFromModal);
  $('startGameButton').addEventListener('click', startGame);
  $('quitGameButton').addEventListener('click', quitGame);
  $('answersGrid').addEventListener('click', event => {
    const button = event.target.closest('[data-answer]');
    if (!button) return;
    handleAnswer(Number(button.dataset.answer), false);
  });
  $('playAgainButton').addEventListener('click', startGame);
  $('homeButton').addEventListener('click', () => { game = null; showScreen('lobbyScreen'); renderLeaderboard(); });
  $('brandHome').addEventListener('click', event => {
    event.preventDefault();
    if (game && !game.finished && $('gameScreen').classList.contains('active')) quitGame();
    else showScreen('lobbyScreen');
  });
  $('soundToggle').addEventListener('click', () => {
    soundOn = !soundOn; writeStorage(STORAGE.sound, soundOn);
    $('soundToggle').classList.toggle('sound-off', !soundOn);
    $('soundToggle').textContent = soundOn ? '♪' : '♫̸';
    $('soundToggle').title = soundOn ? 'Desativar sons' : 'Ativar sons';
    if (soundOn) playSound('tap');
    showToast(soundOn ? 'Sons ativados.' : 'Sons desativados.');
  });

  function init() {
    renderPlayers();
    renderQuickSettings();
    renderLeaderboard();
    $('soundToggle').classList.toggle('sound-off', !soundOn);
    $('soundToggle').textContent = soundOn ? '♪' : '♫̸';
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
    }
  }
  init();
})();
