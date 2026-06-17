/**
 * Main controller – glues UI and all modules together.
 */
document.addEventListener('DOMContentLoaded', () => {
  // ----- DOM elements -----
  const codeInput = document.getElementById('codeInput');
  const roastBtn = document.getElementById('roastBtn');
  const severitySlider = document.getElementById('severitySlider');
  const severityLabel = document.getElementById('severityLabel');
  const ttsToggle = document.getElementById('ttsToggle');
  const execToggle = document.getElementById('execToggle');
  const verdictPlaceholder = document.getElementById('verdictPlaceholder');
  const verdictCard = document.getElementById('verdictCard');
  const roastText = document.getElementById('roastText');
  const exhibitA = document.getElementById('exhibitA');
  const confidenceBar = document.getElementById('confidenceBar');
  const copyRoastBtn = document.getElementById('copyRoastBtn');
  const generateCardBtn = document.getElementById('generateCardBtn');
  const historyList = document.getElementById('historyList');
  const badgeCount = document.getElementById('badgeCount');
  const cardModal = document.getElementById('cardModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalCardContent = document.getElementById('modalCardContent');
  const copyCardTextBtn = document.getElementById('copyCardTextBtn');
  const toast = document.getElementById('toast');
  const lineNumbers = document.getElementById('lineNumbers');

  // ----- Helper: safely call Achievements.updateStats -----
  const updateStats = (obj) => Achievements.updateStats(obj);

  // ----- State -----
  let stats = Achievements.getStats();
  let currentRoast = '';
  let currentCode = '';
  let currentError = null;

  // Set initial toggles from config
  ttsToggle.checked = CONFIG.TTS_ENABLED_DEFAULT;
  execToggle.checked = CONFIG.EXECUTION_ENABLED_DEFAULT;

  // Update severity label
  severitySlider.addEventListener('input', () => {
    const level = parseInt(severitySlider.value);
    severityLabel.textContent = CONFIG.SEVERITY_LEVELS[level].label;
  });

  // ----- Line numbers generator (dynamic) -----
  function updateLineNumbers() {
    const lines = codeInput.value.split('\n').length || 1;
    let html = '';
    for (let i = 1; i <= lines; i++) {
      html += i + '\n';
    }
    lineNumbers.textContent = html;
  }

  codeInput.addEventListener('input', updateLineNumbers);
  codeInput.addEventListener('scroll', () => {
    lineNumbers.scrollTop = codeInput.scrollTop;
  });

  // Initial line numbers
  updateLineNumbers();

  // ----- Typewriter effect -----
  function typewriter(element, text, speed = 30) {
    element.textContent = '';
    let i = 0;
    const timer = setInterval(() => {
      element.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(timer);
      }
    }, speed);
  }

  // ----- Confidence bar animation -----
  function animateConfidenceBar() {
    const randomPercent = Math.floor(Math.random() * 15) + 5; // 5-20%
    confidenceBar.style.width = '100%'; // reset
    setTimeout(() => {
      confidenceBar.style.width = randomPercent + '%';
      confidenceBar.textContent = randomPercent + '% Confidence';
    }, 100);
  }

  // ----- Show toast -----
  function showToast(message, duration = 3000) {
    toast.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), duration);
  }

  // ----- Update achievement badge -----
  function updateBadge() {
    const unlocked = Achievements.getStats().unlockedAchievements;
    badgeCount.textContent = `🏆 ${unlocked}/${achievementsData.length}`;
  }

  // ----- Display roast -----
  function displayRoast(roast, code, error) {
    currentRoast = roast;
    currentCode = code;
    currentError = error;

    verdictPlaceholder.classList.add('hidden');
    verdictCard.classList.remove('hidden');

    // Show exhibit A if error
    if (error) {
      exhibitA.textContent = 'Exhibit A: ' + error;
      exhibitA.classList.remove('hidden');
    } else {
      exhibitA.classList.add('hidden');
    }

    // Typewriter effect
    typewriter(roastText, roast);

    // Confidence bar
    animateConfidenceBar();

    // Show action buttons
    copyRoastBtn.style.display = 'inline-block';
    generateCardBtn.style.display = 'inline-block';
  }

  // ----- Copy roast to clipboard -----
  copyRoastBtn.addEventListener('click', () => {
    copyToClipboard(currentRoast).then(() => {
      showToast('Roast copied!');
      updateStats({ copiesMade: stats.copiesMade + 1 });
      stats = Achievements.getStats();
    });
  });

  // ----- Generate card modal -----
  generateCardBtn.addEventListener('click', () => {
    const cardHTML = CardGenerator.generateCardHTML(currentCode, currentRoast);
    modalCardContent.innerHTML = cardHTML;
    cardModal.classList.remove('hidden');
    updateStats({ cardsGenerated: stats.cardsGenerated + 1 });
    stats = Achievements.getStats();
  });

  closeModalBtn.addEventListener('click', () => cardModal.classList.add('hidden'));
  window.addEventListener('click', (e) => {
    if (e.target === cardModal) cardModal.classList.add('hidden');
  });

  copyCardTextBtn.addEventListener('click', () => {
    const plainText = CardGenerator.getCardPlainText(currentCode, currentRoast);
    copyToClipboard(plainText).then(() => showToast('Card text copied!'));
  });

  // ----- Hall of Shame update -----
  function renderHistory() {
    const history = History.getLast(3);
    historyList.innerHTML = '';
    history.forEach(entry => {
      const li = document.createElement('li');
      li.textContent = truncate(entry.code, 20) + ' – ' + truncate(entry.roast, 30);
      li.addEventListener('click', () => {
        // Load code and roast
        codeInput.value = entry.code;
        updateLineNumbers();
        displayRoast(entry.roast, entry.code, entry.error);
        // Update severity slider to last used? Not stored.
      });
      historyList.appendChild(li);
    });
  }

  // ----- Main roast flow -----
  async function handleRoast() {
    const code = codeInput.value;
    const severity = parseInt(severitySlider.value);

    if (!code.trim()) {
      showToast('Paste some code first, genius.');
      return;
    }

    // Update stats (quick metrics)
    const analysis = analyzeCode(code);

    // Generate roast
    const roast = RoastGenerator.generateRoast(analysis, severity);
    let error = null;

    // Live execution if enabled
    if (execToggle.checked) {
      updateStats({ executionRuns: stats.executionRuns + 1 });
      try {
        error = await Executor.runCode(code);
      } catch (e) {
        // If iframe fails (e.g., file:// protocol), show a friendly error
        error = 'Live execution not available (file:// protocol). Please use a local server or open via http://';
      }
      if (error) {
        updateStats({ totalErrorsCaught: stats.totalErrorsCaught + 1, executionErrors: stats.executionErrors + 1 });
      } else {
        updateStats({ successfulExecutions: stats.successfulExecutions + 1 });
      }
    }

    // Compare with previous (Comeback)
    const comebackMsg = History.compareWithPrevious(code);
    const finalRoast = roast + (comebackMsg ? ' ' + comebackMsg : '');

    // Display
    displayRoast(finalRoast, code, error);

    // Save history
    History.saveHistory({ code, roast: finalRoast, timestamp: Date.now(), error });

    // Update stats from analysis patterns
    const patternUpdates = {};
    analysis.patternsMatched.forEach(p => {
      switch(p.type) {
        case 'console.log': patternUpdates.consoleLogsCaught = (stats.consoleLogsCaught || 0) + p.count; break;
        case 'var-instead-of-let': patternUpdates.varUsagesCaught = (stats.varUsagesCaught || 0) + p.count; break;
        case 'double-equals': patternUpdates.doubleEqualsCaught = (stats.doubleEqualsCaught || 0) + p.count; break;
        case 'eval': patternUpdates.evalUsagesCaught = (stats.evalUsagesCaught || 0) + p.count; break;
        case 'html-tags': patternUpdates.htmlTagsCaught = (stats.htmlTagsCaught || 0) + p.count; break;
        case 'important': patternUpdates.importantUsagesCaught = (stats.importantUsagesCaught || 0) + p.count; break;
        case 'magic-numbers': patternUpdates.magicNumbersCaught = (stats.magicNumbersCaught || 0) + p.count; break;
        case 'no-functions': if (p.count === 0) patternUpdates.noFunctionCount = (stats.noFunctionCount || 0) + 1; break;
        case 'document.write': patternUpdates.documentWriteCaught = (stats.documentWriteCaught || 0) + p.count; break;
        case 'global-this': patternUpdates.globalThisCaught = (stats.globalThisCaught || 0) + p.count; break;
      }
    });
    updateStats(patternUpdates);

    // Severity usage tracking
    const severityUpdates = {};
    if (severity === 0) severityUpdates.mildSeverityCount = (stats.mildSeverityCount || 0) + 1;
    else if (severity === 1) severityUpdates.snarkySeverityCount = (stats.snarkySeverityCount || 0) + 1;
    else if (severity === 2) severityUpdates.harshSeverityCount = (stats.harshSeverityCount || 0) + 1;
    else if (severity === 3) severityUpdates.extremeSeverityCount = (stats.extremeSeverityCount || 0) + 1;
    if (error && severity === 3) severityUpdates.errorWithMaxSeverity = 1;
    updateStats(severityUpdates);

    // General updates
    updateStats({
      roastsSubmitted: stats.roastsSubmitted + 1,
      lastCode: code,
      lastSeverity: severity,
      historyEntries: History.getHistory().length
    });

    // TTS if enabled
    if (ttsToggle.checked) {
      TTS.speakRoast(finalRoast);
      updateStats({ ttsPlayed: stats.ttsPlayed + 1 });
    }

    // Check achievements
    stats = Achievements.getStats();
    const newAchievements = Achievements.checkAchievements(stats);
    newAchievements.forEach(ach => {
      showToast(`🏆 Achievement unlocked: ${ach.title}`, 4000);
    });

    // Update badge and history UI
    updateBadge();
    renderHistory();
  }

  // Event listener for gavel button
  roastBtn.addEventListener('click', handleRoast);

  // ----- Session tracking (unique days) -----
  function trackSession() {
    const lastVisit = localStorage.getItem('lastVisit');
    const today = new Date().toDateString();
    if (lastVisit !== today) {
      localStorage.setItem('lastVisit', today);
      const stats = Achievements.getStats();
      updateStats({ uniqueSessions: stats.uniqueSessions + 1 });
    }
  }
  trackSession();

  // ----- Initial render -----
  renderHistory();
  updateBadge();

  // Set initial severity label
  severityLabel.textContent = CONFIG.SEVERITY_LEVELS[1].label;
});