import { useState } from "react";
import { translateStoryParts } from "../services/aiService";

const IRREGULAR_FORMS = {
  be: ["am", "is", "are", "was", "were", "been", "being"],
  become: ["became", "become", "becoming"],
  begin: ["began", "begun", "beginning"],
  break: ["broke", "broken", "breaking"],
  bring: ["brought", "bringing"],
  buy: ["bought", "buying"],
  catch: ["caught", "catching"],
  choose: ["chose", "chosen", "choosing"],
  come: ["came", "coming"],
  do: ["did", "done", "doing"],
  draw: ["drew", "drawn", "drawing"],
  drink: ["drank", "drunk", "drinking"],
  drive: ["drove", "driven", "driving"],
  eat: ["ate", "eaten", "eating"],
  fall: ["fell", "fallen", "falling"],
  feel: ["felt", "feeling"],
  find: ["found", "finding"],
  fly: ["flew", "flown", "flying"],
  forget: ["forgot", "forgotten", "forgetting"],
  get: ["got", "gotten", "getting"],
  give: ["gave", "given", "giving"],
  go: ["went", "gone", "going"],
  have: ["had", "having"],
  hear: ["heard", "hearing"],
  keep: ["kept", "keeping"],
  know: ["knew", "known", "knowing"],
  leave: ["left", "leaving"],
  lose: ["lost", "losing"],
  make: ["made", "making"],
  meet: ["met", "meeting"],
  pay: ["paid", "paying"],
  put: ["putting"],
  read: ["reading"],
  ride: ["rode", "ridden", "riding"],
  ring: ["rang", "rung", "ringing"],
  rise: ["rose", "risen", "rising"],
  run: ["ran", "running"],
  say: ["said", "saying"],
  see: ["saw", "seen", "seeing"],
  sell: ["sold", "selling"],
  send: ["sent", "sending"],
  sing: ["sang", "sung", "singing"],
  sit: ["sat", "sitting"],
  sleep: ["slept", "sleeping"],
  speak: ["spoke", "spoken", "speaking"],
  spend: ["spent", "spending"],
  stand: ["stood", "standing"],
  swim: ["swam", "swum", "swimming"],
  take: ["took", "taken", "taking"],
  teach: ["taught", "teaching"],
  tell: ["told", "telling"],
  think: ["thought", "thinking"],
  throw: ["threw", "thrown", "throwing"],
  understand: ["understood", "understanding"],
  wear: ["wore", "worn", "wearing"],
  win: ["won", "winning"],
  write: ["wrote", "written", "writing"]
};

function getWordForms(word) {
  const forms = new Set([word]);
  const irregularForms = IRREGULAR_FORMS[word];

  if (irregularForms) {
    irregularForms.forEach((form) => forms.add(form));
    forms.add(`${word}s`);
    return Array.from(forms);
  }

  if (word.endsWith("y") && !/[aeiou]y$/.test(word)) {
    forms.add(`${word.slice(0, -1)}ies`);
    forms.add(`${word.slice(0, -1)}ied`);
  } else {
    forms.add(`${word}s`);
    if (/[sxz]$|(?:ch|sh)$/.test(word)) {
      forms.add(`${word}es`);
    }
    forms.add(word.endsWith("e") ? `${word}d` : `${word}ed`);
  }

  if (word.endsWith("ie")) {
    forms.add(`${word.slice(0, -2)}ying`);
  } else if (word.endsWith("e") && !word.endsWith("ee")) {
    forms.add(`${word.slice(0, -1)}ing`);
  } else {
    forms.add(`${word}ing`);
  }

  return Array.from(forms);
}

function highlightTargetWords(text, targetWords, selectedWord, onSelectWord) {
  if (!text || !targetWords?.length) return text;

  const formToBase = new Map();
  targetWords.forEach((word) => {
    getWordForms(word.toLowerCase()).forEach((form) => {
      formToBase.set(form, word);
    });
  });
  const escaped = Array.from(formToBase.keys())
    .map((form) => form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .sort((a, b) => b.length - a.length);

  if (!escaped.length) return text;

  const regex = new RegExp(`\\b(${escaped.join("|")})\\b`, "gi");
  const parts = text.split(regex);

  return parts.map((chunk, index) => {
    const matchedBase = formToBase.get(chunk.toLowerCase());

    if (!matchedBase) {
      return <span key={index}>{chunk}</span>;
    }

    const isSelected =
      selectedWord && selectedWord.toLowerCase() === matchedBase.toLowerCase();

    return (
      <button
        key={index}
        type="button"
        onClick={() => onSelectWord(matchedBase)}
        className={`mx-0.5 inline rounded px-1.5 py-0.5 font-semibold transition ${
          isSelected
            ? "bg-indigo-600 text-white"
            : "bg-amber-100 text-amber-950 hover:bg-amber-200"
        }`}
        title="Bu kelimenin hikayede hangi anlamda kullanıldığını gör"
      >
        {chunk}
      </button>
    );
  });
}

export default function StoryView({ story, words = [] }) {
  const [showTr, setShowTr] = useState(false);
  const [selectedWord, setSelectedWord] = useState(null);
  const [translatedParts, setTranslatedParts] = useState([]);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState("");

  if (!story) return null;

  const targetWordList = words.map((w) => w.word);
  const parts = story.parts || [];
  const wordUsages = story.wordUsages || [];

  const activeUsage = selectedWord
    ? wordUsages.find(
        (u) => u.word.toLowerCase() === selectedWord.toLowerCase()
      )
    : null;

  const handleTranslationToggle = async () => {
    setTranslationError("");
    if (showTr) {
      setShowTr(false);
      return;
    }

    if (parts.some((part, index) => !translatedParts[index]?.textTr && !part.textTr)) {
      setIsTranslating(true);
      try {
        setTranslatedParts(await translateStoryParts(parts));
      } catch (error) {
        setTranslationError(error.message);
        return;
      } finally {
        setIsTranslating(false);
      }
    }

    setShowTr(true);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Bağlamsal Hikaye {parts.length > 1 ? `• ${parts.length} Bölüm` : ""}
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-900">{story.title}</h2>
          </div>

          <button
            type="button"
            onClick={handleTranslationToggle}
            disabled={isTranslating}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            {isTranslating
              ? "Çeviriliyor..."
              : showTr
                ? "İngilizce metni göster"
                : "Hikâyeyi Türkçeye çevir"}
          </button>
        </div>

        {translationError && (
          <p role="alert" className="mt-3 text-xs text-rose-700">
            {translationError}
          </p>
        )}

        <div className="mt-5 space-y-6">
          {parts.map((part, index) => {
            const translatedText =
              translatedParts[index]?.textTr || part.textTr;

            return (
              <div
                key={part.partNumber}
                className="rounded-xl bg-slate-50/70 p-4 border border-slate-100"
              >
                {parts.length > 1 && (
                  <div className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
                    Bölüm {part.partNumber}
                  </div>
                )}

                {(!showTr || !translatedText) && (
                  <p className="text-base leading-8 text-slate-800">
                    {highlightTargetWords(
                      part.textEn,
                      targetWordList,
                      selectedWord,
                      setSelectedWord
                    )}
                  </p>
                )}

                {showTr && translatedText && (
                  <p className="mt-3 border-t border-slate-200/80 pt-3 text-sm leading-7 text-slate-600">
                    {translatedText}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Hikayedeki Anlam Takibi */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">
            Hikayedeki Kelime ve Anlam Kullanımları
          </h3>
          {selectedWord && (
            <button
              type="button"
              onClick={() => setSelectedWord(null)}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              Seçimi Temizle
            </button>
          )}
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Hikayedeki vurgulu kelimelere veya aşağıdaki listeye tıklayarak hangi anlamda kullanıldığını inceleyebilirsin.
        </p>

        {activeUsage && (
          <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-indigo-950">
                {activeUsage.word}
              </span>
              <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-medium text-white">
                {activeUsage.meaningSummary}
              </span>
            </div>
            {activeUsage.contextNote && (
              <p className="mt-2 text-xs text-indigo-900">{activeUsage.contextNote}</p>
            )}
          </div>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {wordUsages.map((item, idx) => {
            const isSelected =
              selectedWord &&
              selectedWord.toLowerCase() === item.word.toLowerCase();

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedWord(item.word)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-50/70"
                    : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900">{item.word}</span>
                  <span className="rounded bg-white px-2 py-0.5 text-xs font-medium text-slate-700 border border-slate-200">
                    {item.meaningSummary}
                  </span>
                </div>
                {item.contextNote && (
                  <p className="mt-1.5 text-xs text-slate-600">{item.contextNote}</p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}