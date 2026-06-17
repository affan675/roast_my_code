// Application-wide constants and configuration
const CONFIG = {
  MAX_HISTORY: 10,
  SEVERITY_LEVELS: [
    { label: "Mild Tease",   weight: 0.2 },
    { label: "Snarky Comment", weight: 0.5 },
    { label: "Harsh Truth",  weight: 0.8 },
    { label: "Career Ending", weight: 1.0 }
  ],
  TTS_ENABLED_DEFAULT: true,
  EXECUTION_ENABLED_DEFAULT: false,
  CARD_MAX_CODE_LENGTH: 200
};