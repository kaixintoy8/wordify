const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY?.trim();
const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

function parseWordsInput(rawInput) {
  return Array.from(
    new Set(
      rawInput
        .split(/[\n,]+/)
        .map((w) => w.trim().toLowerCase().replace(/[^a-z'-]/g, ""))
        .filter(Boolean)
    )
  );
}

function buildFallbackGroup(title, wordList) {
  const count = wordList.length;
  const cefrLevel = count <= 8 ? "A2–B1" : count <= 18 ? "B1–B2" : "B2–C1";
  const theme = "Kişisel Keşif ve Günlük Bağlam";

  const words = wordList.map((word, idx) => ({
    word,
    phonetic: `/${word}/`,
    meanings: [
      {
        pos: idx % 2 === 0 ? "noun" : "verb",
        definitionEn: `Core contextual meaning of "${word}" in everyday English.`,
        definitionTr: `"${word}" kelimesinin bağlama uygun temel Türkçe karşılığı`,
        exampleEn: `She noticed how "${word}" shaped the moment during the trip.`,
        exampleTr: `Yolculuk sırasında "${word}" kelimesinin o anı nasıl şekillendirdiğini fark etti.`
      },
      {
        pos: idx % 2 === 0 ? "verb" : "adjective",
        definitionEn: `Secondary usage or nuance associated with "${word}".`,
        definitionTr: `"${word}" kelimesinin ikincil kullanım veya yan anlamı`,
        exampleEn: `They reconsidered "${word}" after hearing a different perspective.`,
        exampleTr: `Farklı bir bakış açısı duyduktan sonra "${word}" durumunu yeniden değerlendirdiler.`
      }
    ],
    usedInStoryMeaningIndex: 0
  }));

  const chunkSize = wordList.length > 15 ? Math.ceil(wordList.length / 2) : wordList.length;
  const chunks = [];
  for (let i = 0; i < wordList.length; i += chunkSize) {
    chunks.push(wordList.slice(i, i + chunkSize));
  }

  const parts = chunks.map((chunk, index) => {
    const sentenceEn = `In this part of the journey, characters encounter ${chunk.join(", ")} while making an important decision.`;
    const sentenceTr = `Yolculuğun bu bölümünde karakterler önemli bir karar alırken ${chunk.join(", ")} ifadeleriyle karşılaşır.`;
    return {
      partNumber: index + 1,
      textEn: sentenceEn,
      textTr: sentenceTr
    };
  });

  const wordUsages = wordList.map((word) => ({
    word,
    meaningSummary: "Temel bağlamsal anlam",
    contextNote: `Hikayede "${word}" kelimesi olay akışını destekleyen ana unsur olarak yer alır.`
  }));

  return {
    id: `custom-${Date.now()}`,
    title: title.trim(),
    isCustom: true,
    cefrLevel,
    theme,
    words,
    story: {
      title: `${title.trim()} — Story`,
      parts,
      wordUsages
    },
    songs: [
      {
        title: "Somewhere Only We Know",
        artist: "Keane",
        lyricSnippet: "And so she cries and she takes me home...",
        reason: "Yolculuk, hatıra ve duygusal bağlam atmosferiyle uyumlu olduğu için önerildi.",
        searchQuery: "Keane Somewhere Only We Know lyrics"
      },
      {
        title: "Yellow",
        artist: "Coldplay",
        lyricSnippet: "Look at the stars, look how they shine for you...",
        reason: "Akıcı İngilizce söz yapısı ve güçlü tema uyumu nedeniyle listeye eklendi.",
        searchQuery: "Coldplay Yellow lyrics"
      }
    ]
  };
}

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function validateGeneratedGroup(parsed, title, wordList) {
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.words)) {
    throw new Error("Gemini kelime listesini oluşturamadı. Lütfen tekrar deneyin.");
  }

  const generatedWords = new Map(
    parsed.words
      .filter((item) => hasText(item?.word))
      .map((item) => [item.word.trim().toLowerCase(), item])
  );
  const words = wordList.map((word) => {
    const item = generatedWords.get(word);
    if (!item || !Array.isArray(item.meanings) || item.meanings.length === 0) {
      throw new Error(
        `"${word}" kelimesinin anlamları eksik geldi. Lütfen grubu yeniden oluşturmayı deneyin.`
      );
    }

    const hasCompleteMeanings = item.meanings.every(
      (meaning) =>
        hasText(meaning?.pos) &&
        hasText(meaning.definitionEn) &&
        hasText(meaning.definitionTr) &&
        hasText(meaning.exampleEn) &&
        hasText(meaning.exampleTr)
    );
    if (!hasCompleteMeanings) {
      throw new Error(
        `"${word}" kelimesinin anlam veya örnekleri eksik geldi. Lütfen tekrar deneyin.`
      );
    }

    return { ...item, word, meanings: item.meanings };
  });

  const story = parsed.story;
  if (
    !story ||
    !Array.isArray(story.parts) ||
    story.parts.length === 0 ||
    !story.parts.every((part) => hasText(part?.textEn))
  ) {
    throw new Error("Gemini hikâyeyi oluşturamadı. Lütfen grubu yeniden deneyin.");
  }
  if (!Array.isArray(story.wordUsages)) {
    throw new Error("Gemini hikâye kelime açıklamalarını oluşturamadı.");
  }
  const usageWords = new Set(
    story.wordUsages.filter((item) => hasText(item?.word)).map((item) => item.word.toLowerCase())
  );
  if (wordList.some((word) => !usageWords.has(word))) {
    throw new Error("Hikâyedeki kelime açıklamaları eksik geldi. Lütfen tekrar deneyin.");
  }

  if (
    !Array.isArray(parsed.songs) ||
    !parsed.songs.some((song) => hasText(song?.title) && hasText(song?.artist))
  ) {
    throw new Error("Gemini şarkı önerilerini oluşturamadı. Lütfen grubu yeniden deneyin.");
  }

  return {
    id: `custom-${Date.now()}`,
    title: title.trim(),
    isCustom: true,
    cefrLevel: hasText(parsed.cefrLevel) ? parsed.cefrLevel : "B1",
    theme: hasText(parsed.theme) ? parsed.theme : "Özel Kelime Grubu",
    words,
    story,
    songs: parsed.songs.filter(
      (song) => hasText(song?.title) && hasText(song?.artist)
    )
  };
}

async function getGeminiResponseError(response) {
  let providerMessage = "";
  try {
    const errorData = await response.json();
    providerMessage = errorData?.error?.message || "";
  } catch {
    // Some failed responses do not include a JSON body.
  }

  const details = providerMessage ? ` Ayrıntı: ${providerMessage}` : "";
  if (response.status === 400) {
    return new Error(`Gemini isteği geçersiz bulundu.${details}`);
  }
  if (response.status === 403) {
    return new Error(
      `Gemini API erişimi reddedildi. API anahtarını, Gemini API etkinleştirmesini ve anahtar kısıtlamalarını kontrol edin.${details}`
    );
  }
  if (response.status === 429) {
    return new Error(
      `Gemini kullanım kotası veya hız sınırı aşıldı. Google AI Studio'daki kota ve faturalandırma ayarlarını kontrol edin.${details}`
    );
  }
  if (response.status >= 500) {
    return new Error(`Gemini servisi geçici olarak hata verdi.${details}`);
  }
  return new Error(
    `Gemini API isteği başarısız oldu (HTTP ${response.status}).${details}`
  );
}

async function requestGeminiText(prompt) {
  let response;
  try {
    response = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });
  } catch (error) {
    throw new Error(
      `Gemini servisine ulaşılamadı. İnternet bağlantısını veya ağ erişimini kontrol edin. (${error.message})`
    );
  }

  if (!response.ok) {
    throw await getGeminiResponseError(response);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error("Yapay zekadan boş yanıt alındı.");
  }
  return rawText;
}

export async function generateWordGroupWithAI(title, rawWordsInput) {
  const wordList = parseWordsInput(rawWordsInput);

  if (wordList.length < 5 || wordList.length > 30) {
    throw new Error("Lütfen en az 5, en fazla 30 adet benzersiz İngilizce kelime girin.");
  }

  if (!GEMINI_API_KEY) {
    return buildFallbackGroup(title, wordList);
  }

  const prompt = `
You are an expert English linguistics and language-learning assistant for an app called Wordify.
Create a structured JSON object for a custom word group titled "${title.trim()}" with these target words: ${wordList.join(", ")}.

Rules:
1. Determine the overall CEFR level (e.g., "A1", "A2", "B1", "B2", "C1" or range) and a concise Turkish theme ("theme").
2. For EVERY word in [${wordList.join(", ")}], include:
   - "word" (lowercase)
   - "phonetic" (IPA string)
   - "meanings": array of 1 to 3 distinct meanings with "pos" ("noun", "verb", "adjective", "adverb", etc.), "definitionEn", "definitionTr", "exampleEn", "exampleTr".
   - "usedInStoryMeaningIndex": 0-based index of the meaning used in the story.
3. Write an engaging English story ("story") that uses ALL target words naturally:
   - "title": string
   - "parts": array of objects { "partNumber": number, "textEn": string, "textTr": string }.
   - If there are MORE THAN 15 words (${wordList.length} words here), split the story into 2 or more clear parts for readability.
   - "wordUsages": array of { "word": string, "meaningSummary": string in Turkish, "contextNote": string in Turkish } explaining how each word is used in the story.
4. Suggest 2 to 3 real English songs ("songs") where a target word appears or the theme fits well:
   - Each item must have "title", "artist", "lyricSnippet" (short excerpt), "reason" (in Turkish), and "searchQuery".
5. Respond ONLY with valid JSON matching this exact structure (no markdown fences):
{
  "cefrLevel": "B1",
  "theme": "...",
  "words": [...],
  "story": {
    "title": "...",
    "parts": [{ "partNumber": 1, "textEn": "...", "textTr": "..." }],
    "wordUsages": [{ "word": "...", "meaningSummary": "...", "contextNote": "..." }]
  },
  "songs": [{ "title": "...", "artist": "...", "lyricSnippet": "...", "reason": "...", "searchQuery": "..." }]
}
`;

  const rawText = await requestGeminiText(prompt);
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Gemini yanıtı beklenen biçimde değil. Lütfen tekrar deneyin.");
    }
    throw error;
  }

  return validateGeneratedGroup(parsed, title, wordList);
}

export async function translateStoryParts(parts) {
  if (!GEMINI_API_KEY) {
    throw new Error("Bu hikâyeyi çevirmek için Gemini API anahtarı yapılandırılmalıdır.");
  }

  const prompt = `
Translate each English story part below into natural Turkish.
Return only valid JSON with a "translations" array in the same order and with exactly ${parts.length} strings.
Story parts: ${JSON.stringify(parts.map((part) => part.textEn))}
`;

  let parsed;
  try {
    parsed = JSON.parse(await requestGeminiText(prompt));
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Gemini çeviri yanıtı geçerli JSON biçiminde değil.");
    }
    throw error;
  }

  if (
    !Array.isArray(parsed.translations) ||
    parsed.translations.length !== parts.length ||
    parsed.translations.some((translation) => typeof translation !== "string" || !translation.trim())
  ) {
    throw new Error("Gemini tüm hikâye bölümlerini çeviremedi.");
  }

  return parts.map((part, index) => ({
    ...part,
    textTr: parsed.translations[index].trim()
  }));
}

export { parseWordsInput };