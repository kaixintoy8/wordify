import { useState } from "react";
import { parseWordsInput } from "../services/aiService";

export default function CreateGroupModal({ isOpen, onClose, onCreateGroup, isLoading }) {
  const [title, setTitle] = useState("");
  const [rawWords, setRawWords] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const parsedWords = parseWordsInput(rawWords);
  const wordCount = parsedWords.length;
  const isValidCount = wordCount >= 5 && wordCount <= 30;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Lütfen kelime grubu için bir isim girin.");
      return;
    }

    if (!isValidCount) {
      setError("En az 5, en fazla 30 adet benzersiz İngilizce kelime girmelisiniz.");
      return;
    }

    try {
      await onCreateGroup(title.trim(), rawWords);
      setTitle("");
      setRawWords("");
      onClose();
    } catch (err) {
      setError(err.message || "Grup oluşturulurken hata oluştu.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Özel Kelime Grubu Oluştur
            </h2>
            <p className="text-xs text-slate-500">
              5–30 kelime gir; CEFR seviyesi, çok anlamlı kartlar, hikaye ve şarkılar otomatik üretilsin.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Grup Adı
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Örn: Dizi Notlarım veya IELTS Okuma Kelimeleri"
              disabled={isLoading}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                İngilizce Kelimeler (Virgül veya yeni satır ile ayır)
              </label>
              <span
                className={`text-xs font-semibold ${
                  isValidCount ? "text-emerald-600" : "text-amber-600"
                }`}
              >
                {wordCount} / 30 kelime (Min: 5)
              </span>
            </div>

            <textarea
              rows={5}
              value={rawWords}
              onChange={(e) => setRawWords(e.target.value)}
              placeholder="resilient, ambiguity, detour, negotiate, breakthrough..."
              disabled={isLoading}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
            />

            {wordCount > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {parsedWords.map((w) => (
                  <span
                    key={w}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                  >
                    {w}
                  </span>
                ))}
              </div>
            )}
          </div>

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
              disabled={isLoading || !isValidCount}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Oluşturuluyor..." : "Grubu Oluştur"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}