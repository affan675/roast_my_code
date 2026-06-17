// Regex patterns for detecting code sins.
// Each object: { name, regex (global flag), insult, severityWeight (0-1) }
const CODE_PATTERNS = [
  {
    name: 'console.log',
    regex: /console\.log\s*\(/gi,
    insult: "Debugging with console.log? We have breakpoints in 2026.",
    weight: 0.3
  },
  {
    name: 'single-letter-var',
    regex: /\b[a-zA-Z]\b(?!["'])/g,  // Rough – matches single letter tokens not in strings
    insult: "Single‑letter variables? Are you writing code or algebra homework?",
    weight: 0.4
  },
  {
    name: 'no-functions',
    regex: /function\s+[a-zA-Z_]\w*\s*\(/g,
    insult: "No functions? So you just write spaghetti and pray?",
    weight: 0.6,
    special: 'absence' // if count == 0
  },
  {
    name: 'important',
    regex: /!important/gi,
    insult: "!important? That's your way of saying 'I give up, CSS wins'.",
    weight: 0.7
  },
  {
    name: 'html-tags',
    regex: /<\/?[a-z][\s\S]*?>/gi,
    insult: "HTML? Are you building a website or a crime scene?",
    weight: 0.2
  },
  {
    name: 'eval',
    regex: /\beval\s*\(/gi,
    insult: "eval()? Are you inviting hackers for tea?",
    weight: 0.9
  },
  {
    name: 'var-instead-of-let',
    regex: /\bvar\s+/g,
    insult: "Using `var` in 2026? That's a sin older than IE6.",
    weight: 0.5
  },
  {
    name: 'double-equals',
    regex: /(?<!=|!|>|<|%)={2}(?!=)/g,  // matches == but not ===, !== etc
    insult: "Double equals? Are you trying to summon type coercion demons?",
    weight: 0.4
  },
  {
    name: 'global-this',
    regex: /\bthis\b(?=\s*;|\s*\})/g,  // simplistic
    insult: "`this` without context... hope you know what it points to.",
    weight: 0.3
  },
  {
    name: 'magic-numbers',
    regex: /(?<![a-zA-Z0-9_'"\`])[0-9]{4,}(?![a-zA-Z0-9_'"\`])/g, // numbers >= 1000 without context
    insult: "Magic numbers? I see you enjoy guessing games.",
    weight: 0.3
  },
  {
    name: 'document.write',
    regex: /document\.write\s*\(/gi,
    insult: "document.write()? Did a time traveler from 1998 write this?",
    weight: 0.7
  }
];