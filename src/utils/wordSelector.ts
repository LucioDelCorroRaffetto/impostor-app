const USED_WORDS_KEY = 'impostor_used_words';

export interface UsedWordsData {
  [categoryId: string]: string[];
}

export function getUsedWords(): UsedWordsData {
  try {
    const stored = localStorage.getItem(USED_WORDS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function saveUsedWords(data: UsedWordsData): void {
  try {
    localStorage.setItem(USED_WORDS_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors silently
  }
}

export function selectWord(categoryId: string, availableWords: string[]): string {
  const allUsedWords = getUsedWords();
  const usedInCategory = allUsedWords[categoryId] || [];

  let availableUnused = availableWords.filter(word => !usedInCategory.includes(word));

  // All words used: reset history but exclude the last-played word to avoid immediate repetition
  if (availableUnused.length === 0) {
    const lastUsed = usedInCategory[usedInCategory.length - 1];
    availableUnused = availableWords.filter(word => word !== lastUsed);
    // Edge case: only 1 word in the category
    if (availableUnused.length === 0) {
      availableUnused = availableWords;
    }
    allUsedWords[categoryId] = [];
  }

  const wordToUse = availableUnused[Math.floor(Math.random() * availableUnused.length)];

  if (!allUsedWords[categoryId]) {
    allUsedWords[categoryId] = [];
  }
  allUsedWords[categoryId].push(wordToUse);

  // Once all words cycled through, keep only the last one to anchor the next reset
  if (allUsedWords[categoryId].length >= availableWords.length) {
    allUsedWords[categoryId] = [wordToUse];
  }

  saveUsedWords(allUsedWords);
  return wordToUse;
}

export function clearCategoryHistory(categoryId: string): void {
  const allUsedWords = getUsedWords();
  delete allUsedWords[categoryId];
  saveUsedWords(allUsedWords);
}

export function clearAllHistory(): void {
  localStorage.removeItem(USED_WORDS_KEY);
}
