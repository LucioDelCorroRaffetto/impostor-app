#!/usr/bin/env node

/**
 * Local development API server for testing AI category generation
 */

import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PLACEHOLDER_RE = /^(word|item|category|cosa|palabra|elemento)\d*$/i;

const IS_CATEGORY_GEN_KEY = 'random category names for a party game in Spanish';

function buildPrompt(category) {
  if (category === IS_CATEGORY_GEN_KEY) {
    return `Genera 12 nombres de categorías simples y conocidas para un juego de mesa en español. Cada categoría debe ser corta (2-4 palabras), fácil de entender y reconocida por cualquier persona.
Ejemplos del estilo: "comida rápida", "animales salvajes", "deportes olímpicos", "países de Europa", "profesiones famosas", "frutas tropicales".
No uses los ejemplos dados. Varía entre categorías de cultura, naturaleza, geografía, entretenimiento, deporte y cotidiano.
Responde ÚNICAMENTE con JSON: {"words": ["categoria1", "categoria2", "categoria3"]}`;
  }

  return `Eres un generador de palabras para el juego "El Impostor". Categoría: "${category}"

Lista 40 palabras que pertenezcan ESTRICTAMENTE a esta categoría exacta. Si la categoría especifica una franquicia, marca o grupo específico (por ejemplo "Disney", "Marvel", "Harry Potter"), incluye SOLO elementos de ese grupo exacto.

Reglas:
- UNA sola palabra por elemento (sin espacios, sin artículos, sin expresiones de varias palabras)
- TODAS las palabras en español
- Solo sustantivos concretos: personajes, objetos, lugares o personas
- Permanece estrictamente dentro de los límites de la categoría especificada

Responde ÚNICAMENTE con JSON: {"words": ["item1", "item2", "item3"]}`;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Local API server is running',
    timestamp: new Date().toISOString(),
    nodeVersion: process.version,
    openRouterConfigured: !!process.env.OPENROUTER_API_KEY
  });
});

// Free models, tried in order. Reasoning is off (or minimal) because its tokens count
// against max_tokens and can leave the answer empty.
const FREE_MODELS = [
  { id: 'particle-ai/particle-1:free', reasoning: { enabled: false } },
  { id: 'nvidia/nemotron-3.5-super-vl:free', reasoning: { enabled: false } },
  { id: 'nvidia/nemotron-3.5-lightning:free', reasoning: { enabled: false } },
  { id: 'google/gemma-4-31b-it:free', reasoning: { enabled: false } },
  { id: 'google/gemma-4-26b-a4b-it:free', reasoning: { enabled: false } },
  { id: 'openrouter/free', reasoning: { effort: 'low' } },
];
const MAX_TOKENS = 2000;
const MODEL_TIMEOUT_MS = 15_000;
// Stay below maxDuration in vercel.json so the client always gets a JSON error.
const TOTAL_TIMEOUT_MS = 50_000;

async function callOpenRouter(prompt) {
  let lastError = null;
  const deadline = Date.now() + TOTAL_TIMEOUT_MS;

  for (const { id: model, reasoning } of FREE_MODELS) {
    const remaining = deadline - Date.now();
    if (remaining <= 0) break;

    try {
      console.log(`  🤖 Trying model: ${model}`);

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        signal: AbortSignal.timeout(Math.min(MODEL_TIMEOUT_MS, remaining)),
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3001',
          'X-Title': 'Impostor App - Dev Server',
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: 'system',
              content: 'You are a JSON generator. Output ONLY valid JSON. Never explain or add text outside the JSON object.',
            },
            { role: 'user', content: prompt },
          ],
          temperature: 0.7,
          max_tokens: MAX_TOKENS,
          reasoning,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error(`  ❌ ${model} error:`, errorData.error?.message);
        throw new Error(errorData.error?.message || response.statusText);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (!content) {
        lastError = new Error('Empty response from model');
        continue;
      }

      console.log(`  ✅ Got response from ${model}`);
      return content;
    } catch (err) {
      // Any failure (404, 429, timeout) moves on to the next model, like the production handler
      lastError = err;
    }
  }

  throw lastError ?? new Error('All models failed');
}

function parseRaw(content) {
  // 1. Direct JSON parse
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed.words)) return parsed.words;
    if (Array.isArray(parsed)) return parsed;
  } catch { /* fall through */ }

  // 2. JSON object anywhere in response
  const objMatch = content.match(/\{[\s\S]*\}/);
  if (objMatch) {
    try {
      const parsed = JSON.parse(objMatch[0]);
      if (Array.isArray(parsed.words)) {
        console.log('  ✅ Extracted JSON object from response');
        return parsed.words;
      }
    } catch { /* fall through */ }
  }

  // 3. Completion-style response
  const completionAttempt = '[' + content.trim();
  try {
    const closed = completionAttempt.replace(/,?\s*$/, ']').replace(/"\s*$/, '"]');
    const parsed = JSON.parse(closed);
    if (Array.isArray(parsed) && parsed.length > 0) {
      console.log('  ✅ Reconstructed from completion-style response');
      return parsed;
    }
  } catch { /* fall through */ }

  // 4. JSON array anywhere in response
  const arrMatch = content.match(/\[[\s\S]*\]/);
  if (arrMatch) {
    try {
      const parsed = JSON.parse(arrMatch[0]);
      if (Array.isArray(parsed)) {
        console.log('  ✅ Extracted JSON array from response');
        return parsed;
      }
    } catch { /* fall through */ }
  }

  // 5. Plain text fallback
  const lines = content
    .split(/[\n,]+/)
    .map(l => l.replace(/^[\s\-\*\d\.]+/, '').replace(/["']/g, '').trim().toLowerCase())
    .filter(l => l.length >= 2 && l.length <= 60)
    .filter(l => !PLACEHOLDER_RE.test(l));

  if (lines.length >= 3) {
    console.log(`  ✅ Extracted ${lines.length} items from plain text`);
    return lines;
  }

  return null;
}

// Validate game words — single Spanish nouns, no hyphens, no English
function filterGameWords(words) {
  return words
    .filter(w => typeof w === 'string' && w.trim().length > 0)
    .map(w => w.trim().toLowerCase())
    .filter(w => /^[a-záéíóúüñ]+$/i.test(w))
    .filter(w => w.length >= 3 && w.length <= 30)
    .filter(w => !PLACEHOLDER_RE.test(w))
    .filter((w, i, all) => all.indexOf(w) === i)
    .slice(0, 30);
}

// Validate category names — short phrases allowed
function filterCategoryNames(words) {
  return words
    .filter(w => typeof w === 'string' && w.trim().length > 0)
    .map(w => w.trim().toLowerCase())
    .filter(w => w.length >= 5 && w.length <= 60)
    .filter(w => !PLACEHOLDER_RE.test(w))
    .filter(w => !/^\d+$/.test(w))
    .slice(0, 15);
}

// Main API endpoint
app.post('/api/generate-category', async (req, res) => {
  const { category } = req.body;

  console.log(`🔄 Generating for: "${category}"`);

  if (!category || typeof category !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid category' });
  }

  if (!process.env.OPENROUTER_API_KEY) {
    console.error('❌ OPENROUTER_API_KEY is not configured');
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    const isCategoryGen = category === IS_CATEGORY_GEN_KEY;
    const prompt = buildPrompt(category);
    const content = await callOpenRouter(prompt);
    const raw = parseRaw(content);

    if (!raw) {
      return res.status(500).json({ error: 'Failed to parse AI response' });
    }

    const words = isCategoryGen ? filterCategoryNames(raw) : filterGameWords(raw);

    if (words.length === 0) {
      return res.status(500).json({ error: 'No valid results from AI response' });
    }

    console.log(`✅ Generated ${words.length} ${isCategoryGen ? 'categories' : 'words'} for "${category}"`);
    return res.status(200).json({ words });
  } catch (error) {
    console.error('❌ Error generating category:', error);
    return res.status(500).json({
      error: 'No se pudo generar la categoría. Intenta de nuevo.',
    });
  }
});

// Must match the proxy target in vite.config.ts
const PORT = process.env.PORT || 3001;
app.listen(PORT, '127.0.0.1', () => {
  console.log(`\n🚀 Local API server running on http://localhost:${PORT}`);
  console.log(`🤖 Using OPENROUTER API for real AI-generated categories\n`);
});
