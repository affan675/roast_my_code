/**
 * Achievement management and unlock tracking.
 */
const Achievements = (() => {
  const UNLOCKED_KEY = 'unlockedAchievements';
  const STATS_KEY = 'userStats';

  // Default stats object
  function defaultStats() {
    return {
      roastsSubmitted: 0,
      consoleLogsCaught: 0,
      varUsagesCaught: 0,
      doubleEqualsCaught: 0,
      evalUsagesCaught: 0,
      htmlTagsCaught: 0,
      importantUsagesCaught: 0,
      magicNumbersCaught: 0,
      totalErrorsCaught: 0,
      mildSeverityCount: 0,
      snarkySeverityCount: 0,
      harshSeverityCount: 0,
      extremeSeverityCount: 0,
      comebackCount: 0,
      executionRuns: 0,
      successfulExecutions: 0,
      executionErrors: 0,
      uniqueSessions: 0,
      nightRoasts: 0,
      fastRoast: 0,
      slowRoast: 0,
      emptySubmissions: 0,
      tinyCodeSubmissions: 0,
      copiesMade: 0,
      cardsGenerated: 0,
      ttsPlayed: 0,
      historyEntries: 0,
      unlockedAchievements: 0,
      noFunctionCount: 0,
      documentWriteCaught: 0,
      globalThisCaught: 0,
      spaghettiCodeCount: 0,
      minimalistCount: 0,
      duplicateSubmissions: 0,
      errorWithMaxSeverity: 0,
      allSeveritiesUsed: 0,
      hallOfFameVisit: 0,
      allSinsDetected: 0,
      lastCode: '',
      lastSeverity: -1
    };
  }

  function getStats() {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) {
      const newStats = defaultStats();
      saveStats(newStats);
      return newStats;
    }
    return { ...defaultStats(), ...JSON.parse(raw) };
  }

  function saveStats(stats) {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }

  function updateStats(updates) {
    const stats = getStats();
    Object.assign(stats, updates);
    saveStats(stats);
    return stats;
  }

  function getUnlockedIds() {
    const raw = localStorage.getItem(UNLOCKED_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  function saveUnlockedIds(ids) {
    localStorage.setItem(UNLOCKED_KEY, JSON.stringify(ids));
  }

  /**
   * Check all achievements against current stats. Returns array of newly unlocked achievements.
   */
  function checkAchievements(stats) {
    const unlockedIds = getUnlockedIds();
    const newlyUnlocked = [];

    achievementsData.forEach(ach => {
      if (!unlockedIds.includes(ach.id) && ach.condition(stats)) {
        unlockedIds.push(ach.id);
        newlyUnlocked.push(ach);
      }
    });

    if (newlyUnlocked.length > 0) {
      saveUnlockedIds(unlockedIds);
      // Update stats with new count
      stats.unlockedAchievements = unlockedIds.length;
      saveStats(stats);
    }

    return newlyUnlocked;
  }

  /**
   * Return all achievements with unlocked status for gallery.
   */
  function getAllAchievements() {
    const unlockedIds = getUnlockedIds();
    const stats = getStats();
    return achievementsData.map(ach => ({
      ...ach,
      unlocked: unlockedIds.includes(ach.id)
    }));
  }

  return { getStats, updateStats, checkAchievements, getAllAchievements };
})();