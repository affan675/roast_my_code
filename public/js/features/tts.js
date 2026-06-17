/**
 * Text-to-speech using Web Speech API.
 */
const TTS = (() => {
  let synth = window.speechSynthesis;
  let voices = [];

  function loadVoices() {
    voices = synth.getVoices();
  }

  // Load voices when ready (async)
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }
  loadVoices(); // call once

  function speakRoast(text) {
    if (!synth) return;
    // Cancel any ongoing speech
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    // Pick a deep male voice if available
    const deepVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Male'));
    if (deepVoice) utterance.voice = deepVoice;
    utterance.rate = 0.9;
    utterance.pitch = 0.8;
    synth.speak(utterance);
  }

  return { speakRoast };
})();