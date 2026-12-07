import { useEffect, useState } from "react";
import { pickEnglishVoice, speakEnglish } from "../services/speechService";

export default function WordCard({ wordItem }) {
  const meanings = wordItem.meanings || [];
  const defaultIndex =
    typeof wordItem.usedInStoryMeaningIndex === "number" &&
    meanings[wordItem.usedInStoryMeaningIndex]
      ? wordItem.usedInStoryMeaningIndex
      : 0;

  const [selectedIndex, setSelectedIndex] = useState(defaultIndex);
  const [showAllMeanings, setShowAllMeanings] = useState(false);
  const [accent, setAccent] = useState("en-US");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const [voiceWarning, setVoiceWarning] = useState("");

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const checkEnglishVoice = () => {
      const voice = pickEnglishVoice(accent);
      if (!voice) {
        setVoiceWarning(
          "Tarayıcıda İngilizce ses bulunamadı; varsayılan sistem sesi okuyor olabilir."
        );
      } else {
        setVoiceWarning("");
      }
    };

    checkEnglishVoice();
    window.speechSynthesis.addEventListener("voiceschanged", checkEnglishVoice);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", checkEnglishVoice);
    };
  }, [accent]);

  const activeMeaning = meanings[selectedIndex] || meanings[0];

  const handleSpeak = (text) => {
    if (!text) return;

    if (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      window.speechSynthesis.speaking
    ) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    setSpeechError("");

    try {
      const utterance = speakEnglish(text, { lang: accent, rate: 0.92 });
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = (event) => {
        setIsSpeaking(false);
        if (event.error !== "canceled") {
          setSpeechError(
            "Sesli okuma başlatılamadı. Tarayıcı veya sistem ses ayarlarını kontrol edin."
          );
        }
      };
    } catch (error) {
      setIsSpeaking(false);
      setSpeechError(error.message);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* Üst Başlık: Kelime, Fonetik ve Sesli Okuma */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <div className="flex items-baseline gap-2.5">
            <h3 className="text-xl font-bold text-slate-900">{wordItem.word}</h3>
            {wordItem.phonetic && (
              <span className="text-sm text-slate-500">{wordItem.phonetic}</span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={accent}
            onChange={(e) => setAccent(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-medium text-slate-700"
            title="Telaffuz aksanı"
          >
            <option value="en-US">🇺🇸 US</option>
            <option value="en-GB">🇬🇧 UK</option>
          </select>

          <button
            type="button"
            onClick={() => handleSpeak(wordItem.word)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            {isSpeaking ? "⏹ Durdur" : "🔊 Dinle"}
          </button>

          {meanings.length > 1 && (
            <button
              type="button"
              onClick={() => setShowAllMeanings((prev) => !prev)}
              className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
            >
              {showAllMeanings
                ? "Tek Kart Görünümü"
                : `Tüm Anlamlar (${meanings.length})`}
            </button>
          )}
        </div>
      </div>

      {speechError && (
        <p role="status" className="mt-2 text-xs text-rose-700">
          {speechError}
        </p>
      )}

      {!speechError && voiceWarning && (
        <p role="status" className="mt-2 text-[11px] text-amber-700">
          {voiceWarning}
        </p>
      )}

      {/* Anlam Seçici Sekmeler */}
      {!showAllMeanings && meanings.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {meanings.map((m, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                selectedIndex === idx
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {idx + 1}. {m.pos}
            </button>
          ))}
        </div>
      )}

      {/* Anlam Detayları */}
      <div className="mt-4 space-y-4">
        {(showAllMeanings ? meanings : [activeMeaning]).map((meaning, idx) => {
          if (!meaning) return null;
          const actualIdx = showAllMeanings ? idx : selectedIndex;
          const isStoryMeaning = actualIdx === wordItem.usedInStoryMeaningIndex;

          return (
            <div
              key={actualIdx}
              className={`rounded-xl p-3.5 ${
                showAllMeanings
                  ? isStoryMeaning
                    ? "border border-indigo-200 bg-indigo-50/40"
                    : "border border-slate-100 bg-slate-50"
                  : "bg-slate-50"
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold uppercase text-amber-900">
                  {meaning.pos}
                </span>
                {showAllMeanings && isStoryMeaning && (
                  <span className="text-xs font-medium text-indigo-700">
                    ★ Hikayedeki anlam
                  </span>
                )}
              </div>

              <p className="text-sm font-semibold text-slate-900">
                {meaning.definitionTr}
              </p>
              <p className="mt-1 text-xs text-slate-600">{meaning.definitionEn}</p>

              {meaning.exampleEn && (
                <div className="mt-3 border-t border-slate-200/70 pt-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs italic text-slate-800">
                      “{meaning.exampleEn}”
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSpeak(meaning.exampleEn)}
                      className="shrink-0 rounded px-1.5 py-0.5 text-[11px] text-slate-600 hover:bg-slate-200"
                      title="Örnek cümleyi dinle"
                    >
                      🔉
                    </button>
                  </div>
                  {meaning.exampleTr && (
                    <p className="mt-1 text-xs text-slate-500">{meaning.exampleTr}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}