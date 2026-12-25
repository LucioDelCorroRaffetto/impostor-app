import { sanitizeWords } from '../utils/sanitizeWords';

const CACHE_KEY = 'ai_categories';
const CACHE_EXPIRATION = 7 * 24 * 60 * 60 * 1000;

const usedAbsurdCategories = new Set<string>();

interface CachedCategory {
  words: string[];
  createdAt: number;
}

interface CacheStorage {
  [category: string]: CachedCategory;
}

function getCacheStorage(): CacheStorage {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    return cached ? JSON.parse(cached) : {};
  } catch {
    return {};
  }
}

function saveCacheStorage(storage: CacheStorage): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(storage));
  } catch (e: unknown) {
    // If quota exceeded, evict the oldest entry and retry once
    const isQuotaError =
      e instanceof DOMException &&
      (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED');
    if (isQuotaError) {
      try {
        const entries = Object.entries(storage).sort(
          ([, a], [, b]) => a.createdAt - b.createdAt
        );
        if (entries.length > 1) {
          delete storage[entries[0][0]];
          localStorage.setItem(CACHE_KEY, JSON.stringify(storage));
        }
      } catch {
        // Give up silently — cache is nice-to-have, not critical
      }
    }
  }
}

function sanitizeCacheKey(raw: string): string {
  return raw.toLowerCase().trim().replace(/[^a-z0-9áéíóúüñ\s-]/gi, '').slice(0, 100);
}

function isCacheValid(createdAt: number): boolean {
  return Date.now() - createdAt < CACHE_EXPIRATION;
}

async function requestWords(category: string): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch('/api/generate-category', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ category }),
    });
  } catch {
    throw new Error('No se pudo conectar. Revisá tu conexión a internet.');
  }

  if (!response.ok) {
    console.error('Category API error:', response.status);
    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error || 'No se pudo generar la categoría. Intenta de nuevo.');
  }

  const data = (await response.json().catch(() => null)) as { words?: unknown } | null;
  return data?.words;
}

export async function generateCategoryWords(category: string): Promise<string[]> {
  const cacheKey = sanitizeCacheKey(category);
  const storage = getCacheStorage();
  const cached = storage[cacheKey];

  if (cached && isCacheValid(cached.createdAt)) {
    if (Array.isArray(cached.words) && cached.words.length >= 5 && cached.words.every(w => typeof w === 'string' && w.length >= 3)) {
      return cached.words;
    } else {
      console.warn('Invalid cached data, clearing cache');
      delete storage[cacheKey];
      saveCacheStorage(storage);
    }
  }

  if (!cacheKey) {
    throw new Error('Escribí un nombre de categoría válido.');
  }

  const parsed = await requestWords(category);

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('No se pudo generar la categoría. Intenta de nuevo.');
  }

  const finalWords = sanitizeWords(parsed);

  // 10 unique words is enough for a party game — the word selector handles repetition gracefully.
  // We never pad with unrelated generic words since they break the game experience.
  const MIN_WORDS = 10;

  if (finalWords.length < MIN_WORDS) {
    throw new Error(`No se generaron suficientes palabras para esta categoría (${finalWords.length}). Probá con otra.`);
  }

  storage[cacheKey] = {
    words: finalWords,
    createdAt: Date.now(),
  };
  saveCacheStorage(storage);

  return finalWords;
}

function formatCategoryName(raw: string): string {
  if (!raw) return 'categoría aleatoria';
  const trimmed = raw.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export async function generateRandomAbsurdCategory(): Promise<string> {
  const parsed = await requestWords('random category names for a party game in Spanish');

  const fallbackCategories = [
    'cosas raras de una nevera alienígena',
    'trabajos que podría tener un pingüino',
    'objetos que un mago podría perder',
    'cosas que un dinosaurio programador tendría',
    'juegos que sólo existen en sueños',
  ];

  const names = Array.isArray(parsed)
    ? parsed.filter((name): name is string => typeof name === 'string')
    : [];
  const candidates = names.length > 0 ? names : fallbackCategories;

  let available = candidates.filter((name) => !usedAbsurdCategories.has(name.toLowerCase()));

  if (available.length === 0) {
    usedAbsurdCategories.clear();
    available = candidates;
  }

  const selected = formatCategoryName(available[Math.floor(Math.random() * available.length)]);
  usedAbsurdCategories.add(selected.toLowerCase());

  return selected;
}

export function clearCategoryCache(category: string): void {
  const cacheKey = sanitizeCacheKey(category);
  const storage = getCacheStorage();
  delete storage[cacheKey];
  saveCacheStorage(storage);
}

export function clearAllCategoryCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch (e) {
    console.error('Failed to clear category cache:', e);
  }
}

export function getCacheStats(): {
  count: number;
  categories: Array<{ name: string; createdAt: string; daysOld: number }>;
} {
  const storage = getCacheStorage();
  const categories = Object.entries(storage).map(([name, data]) => {
    const daysOld = Math.floor(
      (Date.now() - data.createdAt) / (24 * 60 * 60 * 1000)
    );
    return {
      name,
      createdAt: new Date(data.createdAt).toISOString(),
      daysOld,
    };
  });

  return {
    count: categories.length,
    categories,
  };
}

