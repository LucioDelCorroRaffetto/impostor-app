
export default async function handler(
  req: { method?: string; body?: { category: string } },
  res: { status: (code: number) => { json: (data: unknown) => void } }
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { category } = req.body || {};

  if (!category || typeof category !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid category parameter' });
  }

  if (!process.env.OPENROUTER_API_KEY) {
    console.error('OPENROUTER_API_KEY is not configured');
    return res.status(500).json({ error: 'API key not configured' });
  }

  const PLACEHOLDER_RE = /^(word|item|category|cosa|palabra|elemento)\d*$/i;

  function extractWords(text: string): string[] | null {
    const clean = text.replace(/```(?:json)?\s*/g, '').replace(/```/g, '');

    // 1. Direct JSON parse
    try {
      const p = JSON.parse(clean);
      if (Array.isArray(p?.words)) return p.words;
      if (Array.isArray(p)) return p;
    } catch { /* fall through */ }

    // 2. JSON object anywhere in response
    const objMatch = clean.match(/\{[\s\S]*?\}/);
    if (objMatch) {
      try {
        const p = JSON.parse(objMatch[0]);
        if (Array.isArray(p?.words)) return p.words;
      } catch { /* fall through */ }
    }

    // 3. Completion-style response — model only returned the tail of the array
    const completionAttempt = '[' + clean.trim();
    try {
      const closed = completionAttempt.replace(/,?\s*$/, ']').replace(/"\s*$/, '"]');
      const p = JSON.parse(closed);
      if (Array.isArray(p) && p.length > 0) return p;
    } catch { /* fall through */ }

    // 4. JSON array anywhere in response
    const arrMatch = clean.match(/\[[\s\S]*\]/s);
    if (arrMatch) {
      try {
        const p = JSON.parse(arrMatch[0]);
        if (Array.isArray(p)) return p;
      } catch { /* fall through */ }
    }

    // 5. Plain text fallback — commas, newlines, bullets
    const lines = clean
      .split(/[\n,]+/)
      .map(l => l.replace(/^[\s\-\*\d\.]+/, '').replace(/["']/g, '').trim().toLowerCase())
      .filter(l => l.length >= 2 && l.length <= 60)
      .filter(l => !PLACEHOLDER_RE.test(l));

    if (lines.length >= 3) return lines;

    return null;
  }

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

  async function callModel(prompt: string): Promise<string[]> {
    let lastError: Error | null = null;
    const deadline = Date.now() + TOTAL_TIMEOUT_MS;

    for (const { id: model, reasoning } of FREE_MODELS) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) break;

      try {
        console.log(`Trying model: ${model}`);

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          signal: AbortSignal.timeout(Math.min(MODEL_TIMEOUT_MS, remaining)),
          headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': process.env.VERCEL_URL
              ? `https://${process.env.VERCEL_URL}`
              : 'https://impostor-app.vercel.app',
            'X-Title': 'Impostor App - AI Categories',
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
          const errorData = await response.json() as { error?: { message: string; code?: number } };
          console.error(`Model ${model} error:`, errorData);
          if (response.status === 404 || errorData.error?.code === 404) {
            lastError = new Error(`API Error: ${errorData.error?.message || response.statusText}`);
            continue;
          }
          throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
        }

        const data = await response.json() as { choices: Array<{ message: { content: string } }> };
        const rawContent = data.choices?.[0]?.message?.content;

        console.log(`Raw AI response from ${model}:`, rawContent);

        if (!rawContent) {
          lastError = new Error('No response from OpenRouter API');
          continue;
        }

        const extracted = extractWords(rawContent);

        if (!extracted || extracted.length === 0) {
          lastError = new Error('Could not parse words from AI response');
          continue;
        }

        return extracted;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        console.error(`Model ${model} failed:`, lastError.message);
        continue;
      }
    }

    throw lastError ?? new Error('All models failed to generate words');
  }

  // Validate game words — single Spanish nouns only
  function filterGameWords(words: string[]): string[] {
    return words
      .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
      .map(w => w.trim().toLowerCase())
      .filter(w => /^[a-záéíóúüñ]+$/i.test(w))  // no hyphens, no spaces, no English
      .filter(w => w.length >= 3 && w.length <= 30)
      .filter(w => !PLACEHOLDER_RE.test(w))
      .filter((w, i, all) => all.indexOf(w) === i)
      .slice(0, 30);
  }

  // Validate category names — short phrases allowed
  function filterCategoryNames(words: string[]): string[] {
    return words
      .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
      .map(w => w.trim().toLowerCase())
      .filter(w => w.length >= 5 && w.length <= 60)
      .filter(w => !PLACEHOLDER_RE.test(w))
      .filter(w => !/^\d+$/.test(w))
      .slice(0, 15);
  }

  try {
    console.log('Category input:', category);

    const IS_CATEGORY_GEN = category === 'random category names for a party game in Spanish';

    let prompt = '';

    if (IS_CATEGORY_GEN) {
      prompt = `Genera 12 nombres de categorías simples y conocidas para un juego de mesa en español. Cada categoría debe ser corta (2-4 palabras), fácil de entender y reconocida por cualquier persona.
Ejemplos del estilo: "comida rápida", "animales salvajes", "deportes olímpicos", "países de Europa", "profesiones famosas", "frutas tropicales".
No uses los ejemplos dados. Varía entre categorías de cultura, naturaleza, geografía, entretenimiento, deporte y cotidiano.
Responde ÚNICAMENTE con JSON: {"words": ["categoria1", "categoria2", "categoria3"]}`;
    } else {
      prompt = `Eres un generador de palabras para el juego "El Impostor". Categoría: "${category}"

Lista 40 palabras que pertenezcan ESTRICTAMENTE a esta categoría exacta. Si la categoría especifica una franquicia, marca o grupo específico (por ejemplo "Disney", "Marvel", "Harry Potter"), incluye SOLO elementos de ese grupo exacto.

Reglas:
- UNA sola palabra por elemento (sin espacios, sin artículos, sin expresiones de varias palabras)
- TODAS las palabras en español
- Solo sustantivos concretos: personajes, objetos, lugares o personas
- Permanece estrictamente dentro de los límites de la categoría especificada

Responde ÚNICAMENTE con JSON: {"words": ["item1", "item2", "item3"]}`;
    }

    console.log('Generated prompt:', prompt);

    const raw = await callModel(prompt);
    const validWords = IS_CATEGORY_GEN ? filterCategoryNames(raw) : filterGameWords(raw);

    console.log(`Valid ${IS_CATEGORY_GEN ? 'categories' : 'words'}:`, validWords.length);

    if (validWords.length === 0) {
      throw new Error('No valid results from AI response');
    }

    return res.status(200).json({ words: validWords });
  } catch (error) {
    console.error('Error generating category:', error);
    const isCreditsError =
      error instanceof Error && error.message.toLowerCase().includes('credits');
    return res.status(500).json({
      error: isCreditsError
        ? 'El servicio de IA no está disponible en este momento. Intenta más tarde.'
        : 'No se pudo generar la categoría. Intenta de nuevo.',
    });
  }
}
