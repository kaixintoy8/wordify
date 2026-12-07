let cachedVoices = [];

function loadVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length > 0) {
    cachedVoices = voices;
  }
  return voices.length > 0 ? voices : cachedVoices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
}

export function pickEnglishVoice(preferredLang = "en-US") {
  const voices = loadVoices();
  const englishVoices = voices.filter((voice) => /^en[-_]/i.test(voice.lang));

  if (englishVoices.length === 0) {
    return null;
  }

  const naturalPreferred = englishVoices.find((voice) =>
    /natural|neural|google|siri|jenny|aria|samantha/i.test(voice.name)
  );
  if (naturalPreferred) {
    return naturalPreferred;
  }

  const targetMatch = englishVoices.find((voice) =>
    voice.lang?.toLowerCase().startsWith(preferredLang.toLowerCase())
  );
  if (targetMatch) {
    return targetMatch;
  }

  return (
    englishVoices.find((voice) => /^en[-_]us/i.test(voice.lang)) ||
    englishVoices[0]
  );
}

export function speakEnglish(text, { lang = "en-US", rate } = {}) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    throw new Error("Bu tarayıcı sesli okumayı desteklemiyor.");
  }

  const synthesis = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  const preferredVoice = pickEnglishVoice(lang);

  if (preferredVoice) {
    utterance.voice = preferredVoice;
    utterance.lang = preferredVoice.lang;
  } else {
    utterance.lang = lang;
  }

  const wordCount = text.trim().split(/\s+/).length;
  utterance.rate = typeof rate === "number" ? rate : wordCount === 1 ? 0.82 : 0.92;
  utterance.pitch = 1;
  utterance.volume = 1;

  synthesis.cancel();
  synthesis.speak(utterance);
  return utterance;
}