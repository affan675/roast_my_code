/**
 * Manages localStorage history of roasts.
 */
const History = (() => {
  const STORAGE_KEY = 'roastHistory';

  function getHistory() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  function saveHistory(entry) {
    const history = getHistory();
    history.unshift(entry); // newest first
    // Keep only MAX_HISTORY items
    if (history.length > CONFIG.MAX_HISTORY) {
      history.length = CONFIG.MAX_HISTORY;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }

  function getLast(n = 1) {
    const history = getHistory();
    return history.slice(0, n);
  }

  /**
   * Compare current code with previous entry and generate a comeback message.
   */
  function compareWithPrevious(currentCode) {
    const history = getHistory();
    if (history.length === 0) return '';
    const last = history[0];
    // Simple metrics: line count
    const currentLines = currentCode.split('\n').length;
    const lastLines = last.code.split('\n').length;
    const diff = currentLines - lastLines;

    if (diff > 5) {
      return `You added ${diff} lines since last time. That's not improvement, it's expansion of failure.`;
    } else if (diff < -5) {
      return `You removed ${-diff} lines. Even deleting code didn't save you.`;
    } else {
      return "Your code hasn't changed much... and neither has its quality.";
    }
  }

  return { saveHistory, getHistory, getLast, compareWithPrevious };
})();