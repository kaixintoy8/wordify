/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { parseWordsInput } from "../services/aiService";

export default function EditGroupModal({
  group,
  isOpen,
  isLoading,
  onClose,
  onSave
}) {
  const [words, setWords] = useState(
    () => group?.words?.map((item) => item.word) || []
  );
  const [wordInput, setWordInput] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && group) {
      setWords(group.words.map((item) => item.word));
      setWordInput("");
      setError("");
    }
  }, [group, isOpen]);

  if (!isOpen || !group) return null;

  const handleAddWords = () => {
    const newWords = parseWordsInput(wordInput);
    const additions = newWords.filter((word) => !words.includes(word));

    if (additions.length === 0) {
      setError("Eklemek için yeni ve geçerli bir İngilizce kelime girin.");
      return;
    }
    if (words.length + additions.length > 30) {
      setError("Bir grupta en fazla 30 kelime olabilir.");
      return;
    }

    setWords((current) => [...current, ...additions]);
    setWordInput("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (words.length < 5 || words.length > 30) {
      setError("Kelime grubu 5–30 kelime arasında olmalıdır.");
      return;
    }

    try {
      await onSave(group, words);
    } catch (saveError) {
      setError(saveError.message || "Kelime grubu güncellenirken hata oluştu.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Kelime Grubunu Düzenle
            </h2>
            <p className="mt-1 text-xs text-slate-500">{group.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100"
            aria-label="Düzenlemeyi kapat"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="edit-group-words"
                className="text-xs font-semibold uppercase tracking-wide text-slate-700"
              >
                Kelimeler
              </label>
              <span className="text-xs font-semibold text-slate-500">
                {words.length} / 30
              </span>
            </div>
            <div className="mt-2 flex gap-2">
              <input
                id="edit-group-words"
                value={wordInput}
                onChange={(event) => setWordInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleAddWords();
                  }
                }}
                placeholder="Eklenecek kelime(ler)"
                disabled={isLoading || words.length >= 30}
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddWords}
                disabled={isLoading || words.length >= 30}
                className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
              >
                Ekle
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {words.map((word) => (
                <span
                  key={word}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 py-1 pl-2.5 pr-1 text-xs font-medium text-slate-700"
                >
                  {word}
                  <button
                    type="button"
                    onClick={() => {
                      setWords((current) => current.filter((item) => item !== word));
                      setError("");
                    }}
                    disabled={isLoading}
                    className="rounded px-1.5 py-0.5 text-slate-500 hover:bg-rose-100 hover:text-rose-700"
                    aria-label={`${word} kelimesini çıkar`}
                    title={`${word} kelimesini çıkar`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <p className="rounded-xl bg-indigo-50 px-3.5 py-2.5 text-xs leading-relaxed text-indigo-900">
            Kaydettiğinde kelime kartları, hikâye ve şarkı önerileri yeni listeye
            göre yeniden oluşturulur. En az 5, en fazla 30 kelime ekleyebilirsin.
          </p>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={isLoading || words.length < 5 || words.length > 30}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "İçerik yenileniyor..." : "Kaydet ve yenile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
