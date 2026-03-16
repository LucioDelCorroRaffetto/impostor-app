export function sanitizeWords(words: string[]): string[] {
  return words
    .map((w) => w.trim().toLowerCase().replace(/\s+/g, '-'))
    .filter((w) => /^[a-záéíóúüñ\-]+$/i.test(w))
    .filter((w) => w.length >= 3 && w.length <= 20)
    .filter((w, index, arr) => arr.indexOf(w) === index)
    .slice(0, 30);
}

export function parseWordsJSON(jsonString: string): string[] | null {
  try {
    const parsed = JSON.parse(jsonString);

    if (!Array.isArray(parsed)) {
      return null;
    }

    if (!parsed.every((item) => typeof item === 'string')) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}
