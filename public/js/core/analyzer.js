/**
 * Static analysis using regex patterns.
 * Returns object with matches per pattern and overall errors.
 */
function analyzeCode(code) {
  const analysis = {
    patternsMatched: [],
    suggestions: [],
    isEmpty: false,
    tooShort: false
  };

  if (!code || code.trim().length === 0) {
    analysis.isEmpty = true;
    return analysis;
  }

  if (code.trim().length < 20) {
    analysis.tooShort = true;
    return analysis;
  }

  CODE_PATTERNS.forEach(pattern => {
    let count = 0;
    // Special handling for absence patterns
    if (pattern.special === 'absence') {
      count = (code.match(pattern.regex) || []).length;
      if (count === 0) {
        analysis.patternsMatched.push({
          type: pattern.name,
          count: 0,
          insult: pattern.insult,
          weight: pattern.weight
        });
      }
      return;
    }

    const matches = code.match(pattern.regex);
    if (matches && matches.length > 0) {
      count = matches.length;
      analysis.patternsMatched.push({
        type: pattern.name,
        count,
        insult: pattern.insult,
        weight: pattern.weight
      });
    }
  });

  return analysis;
}