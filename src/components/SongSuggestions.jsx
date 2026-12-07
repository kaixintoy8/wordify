export default function SongSuggestions({ songs = [] }) {
  if (!songs.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
        Bu grup için henüz şarkı önerisi eklenmemiş.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {songs.map((song, index) => {
        const query = encodeURIComponent(
          song.searchQuery || `${song.artist} ${song.title} lyrics`
        );
        const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
          `${song.artist} ${song.title}`
        )}`;
        const lyricsSearchUrl = `https://www.google.com/search?q=${query}`;

        return (
          <div
            key={index}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    🎵 {song.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">{song.artist}</p>
                </div>
              </div>

              {song.lyricSnippet && (
                <blockquote className="mt-3 rounded-xl border-l-4 border-indigo-400 bg-slate-50 p-3 text-xs italic text-slate-700">
                  “{song.lyricSnippet}”
                </blockquote>
              )}

              {song.reason && (
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-800">Neden önerildi: </span>
                  {song.reason}
                </p>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
              >
                Dinle (YouTube)
              </a>
              <a
                href={lyricsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                Sözleri İncele
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}