const USED_WORDS_KEY = 'impostor_used_words';

export interface UsedWordsData {
  [categoryId: string]: string[];
}

export function getUsedWords(): UsedWordsData {
  const stored = localStorage.getItem(USED_WORDS_KEY);
  return stored ? JSON.parse(stored) : {};
}

export function saveUsedWords(data: UsedWordsData): void {
  localStorage.setItem(USED_WORDS_KEY, JSON.stringify(data));
}

export function selectWord(categoryId: string, availableWords: string[]): string {
  const allUsedWords = getUsedWords();
  const usedInCategory = allUsedWords[categoryId] || [];

  const availableUnused = availableWords.filter(word => !usedInCategory.includes(word));

  let wordToUse: string;
  if (availableUnused.length === 0) {
    wordToUse = availableWords[Math.floor(Math.random() * availableWords.length)];
    allUsedWords[categoryId] = [];
  } else {
    wordToUse = availableUnused[Math.floor(Math.random() * availableUnused.length)];
  }

  if (!allUsedWords[categoryId]) {
    allUsedWords[categoryId] = [];
  }
  allUsedWords[categoryId].push(wordToUse);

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
