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

  // Robust JSON extraction function
  function extractJsonArray(text: string): string[] | null {
    // Remove markdown code blocks
    let cleaned = text.replace(/```(?:json)?\s*/g, '').replace(/```\s*/g, '');
    // Remove any leading/trailing text before/after the array
    const arrayMatch = cleaned.match(/\[.*\]/s);
    if (arrayMatch) {
      try {
        const parsed = JSON.parse(arrayMatch[0]);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse extracted array:', e);
      }
    }
    return null;
  }

  async function generateWords(prompt: string, maxRetries: number = 1): Promise<string[]> {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Attempt ${attempt + 1}: Sending prompt to AI`);

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': process.env.VERCEL_URL
              ? `https://${process.env.VERCEL_URL}`
              : 'https://impostor-app.vercel.app',
            'X-Title': 'Impostor App - AI Categories',
          },
          body: JSON.stringify({
            model: 'openai/gpt-4o',
            messages: [
              {
                role: 'user',
                content: prompt,
              },
            ],
            temperature: 0.7,
            max_tokens: 1000,
            response_format: { type: 'json_object' },
          }),
        });

        if (!response.ok) {
          const errorData = await response.json() as { error?: { message: string } };
          console.error('OpenRouter API error:', errorData);
          if (attempt === maxRetries) {
            throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
          }
          continue;
        }

        const data = await response.json() as { choices: Array<{ message: { content: string } }> };
        const rawContent = data.choices?.[0]?.message?.content;

        console.log('Raw AI response:', rawContent);

        if (!rawContent) {
          if (attempt === maxRetries) {
            throw new Error('No response from OpenRouter API');
          }
          continue;
        }

        // Try direct JSON parse first
        let parsedData: { words?: unknown };
        try {
          parsedData = JSON.parse(rawContent);
        } catch {
          // Extract JSON array
          const extracted = extractJsonArray(rawContent);
          if (extracted) {
            parsedData = { words: extracted };
          } else {
            if (attempt === maxRetries) {
              throw new Error('No valid JSON found in AI response');
            }
            continue;
          }
        }

        const words = parsedData.words;

        if (!Array.isArray(words)) {
          if (attempt === maxRetries) {
            throw new Error('AI response does not contain a words array');
          }
          continue;
        }

        // Validate and filter words
        const validWords = words
          .filter((word): word is string => typeof word === 'string' && word.trim().length > 0)
          .map(word => word.trim())
          .filter(word => /^[a-záéíóúüñ]+$/i.test(word))
          .filter(word => word.length >= 3 && word.length <= 20)
          .slice(0, 30); // Take first 30 after filtering

        console.log(`Valid words after filtering (attempt ${attempt + 1}):`, validWords.length);

        if (validWords.length > 0) {
          return validWords;
        } else if (attempt === maxRetries) {
          // Even if we get 0 valid words, return an empty array to avoid breaking the UI.
          console.warn(`Only ${validWords.length} valid words generated after ${maxRetries + 1} attempts`);
          return [];
        }
        // Retry if no valid words
      } catch (error) {
        if (attempt === maxRetries) {
          throw error;
        }
        console.error(`Attempt ${attempt + 1} failed:`, error);
      }
    }
    throw new Error('Failed to generate words after retries');
  }

  try {
    const categoryLower = category.toLowerCase();
    let prompt = '';

    console.log('Category input:', category);

    if (category === 'absurd, funny, and unusual category names for a party game in Spanish') {
      prompt = `Generate 10 absurd, funny, and unusual category names for a party game in Spanish.

Rules:
- Only single category names
- No explanations
- No sentences
- No numbering
- No punctuation

Return ONLY valid JSON:
{
"words": ["category1","category2","category3"]
}`;
    } else {
      prompt = `Generate 60 Spanish words strongly related to the category "${category}".

Rules:
- Only single Spanish words
- No explanations
- No sentences
- No numbering
- No punctuation

Return ONLY valid JSON:
{
"words": ["word1","word2","word3"]
}`;
    }

    console.log('Generated prompt:', prompt);

    const validWords = await generateWords(prompt);

    console.log('Final words to return:', validWords);

    return res.status(200).json({ words: validWords });
  } catch (error) {
    console.error('Error generating category:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
}
