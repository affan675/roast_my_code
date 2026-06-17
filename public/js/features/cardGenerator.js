/**
 * Generates a shareable roast card (HTML and plain text).
 */
const CardGenerator = (() => {
  function generateCardHTML(code, roast) {
    const codeTruncated = truncate(code, CONFIG.CARD_MAX_CODE_LENGTH);
    const caseNumber = 'CASE-' + Math.floor(Math.random() * 90000 + 10000);
    return `
      <div class="roast-card" style="font-family: monospace; border: 2px solid red; padding: 15px; background: #111; color: #eee; border-radius: 10px;">
        <div style="text-align: right; font-size: 2rem; color: red; transform: rotate(-10deg);">GUILTY</div>
        <p style="font-size: 1.2rem; color: #ff0040; font-weight: bold;">🔥 ${roast}</p>
        <pre style="background: #000; color: #0f0; padding: 10px; border-radius: 5px; overflow-x: auto;">${escapeHTML(codeTruncated)}</pre>
        <p style="text-align: right; font-size: 0.8rem; color: #888;">Case #${caseNumber}</p>
      </div>
    `;
  }

  function getCardPlainText(code, roast) {
    const codeTruncated = truncate(code, CONFIG.CARD_MAX_CODE_LENGTH);
    const caseNumber = 'CASE-' + Math.floor(Math.random() * 90000 + 10000);
    return `=== ROAST CARD ===
GUILTY!
Roast: ${roast}
Code Snippet:
${codeTruncated}
Case #${caseNumber}
======================`;
  }

  // Helper to escape HTML
  function escapeHTML(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  return { generateCardHTML, getCardPlainText };
})();