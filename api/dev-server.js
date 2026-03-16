#!/usr/bin/env node

/**
 * Local development API server for testing AI category generation
 * NOW CALLS OPENROUTER API - Real AI-generated categories!
 */

import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

// Banned words filter
const bannedWords = [
  "cosa",
  "objeto",
  "elemento",
  "concepto",
  "tema",
  "misterio",
  "peligro",
  "mente",
  "extraño",
  "clásico"
];

/**
 * Builds a specialized prompt based on the category type
 * @param {string} category - The category name
 * @returns {string} The AI prompt
 */
function buildPrompt(category) {
  const c = category.toLowerCase();

  // PROMPT TYPE 1 — HORROR MOVIES
  if (c.includes('terror') || c.includes('horror')) {
    return `Generate 60 Spanish words that are **concrete elements from horror movies**.

Category: "${category}"

Strict rules:
* Only concrete nouns
* Must be typical horror movie elements
* Examples: monsters, creatures, locations, objects, supernatural things
* Avoid abstract concepts like "misterio", "peligro", "mente"
* Avoid generic words
* No verbs
* No adjectives
* Do NOT generate multi-word expressions
* No compound nouns

Examples of valid words:
vampiro, zombi, fantasma, demonio, tumba, cementerio, cuchillo, sangre

Return ONLY valid JSON:
{
"words": ["word1","word2","word3"]
}`;
  }

  // PROMPT TYPE 2 — FOOTBALL PLAYERS
  if (c.includes('futbol') || c.includes('futbolistas') || c.includes('football') || c.includes('jugadores')) {
    return `Generate 60 names of famous football players.

Category: "${category}"

Rules:
* Only surnames
* No teams
* No positions
* No football concepts
* Do NOT generate multi-word expressions

Example valid outputs:
messi, ronaldo, neymar, mbappe, modric

Return JSON:
{
"words": ["word1","word2","word3"]
}`;
  }

  // PROMPT TYPE 3 — FOOD
  if (c.includes('comida') || c.includes('food')) {
    return `Generate 60 types of dishes or edible foods.

Category: "${category}"

Rules:
* Only edible items
* No cooking verbs
* No ingredients categories
* No abstract food concepts
* Do NOT generate multi-word expressions

Examples:
pizza, hamburguesa, sushi, empanada, pasta

Return JSON:
{
"words": ["word1","word2","word3"]
}`;
  }

  // PROMPT TYPE 4 — ABSURD MODE
  if (c.includes('absurdo') || c.includes('random') || c.includes('loco') || c.includes('raro')) {
    return `Generate a funny absurd category for a party game and then generate 60 words for it.

Example absurd categories:
* things you might find in an alien refrigerator
* jobs a penguin could have
* objects a wizard might lose
* things a dinosaur programmer would own

For the absurd category you choose, generate 60 related words.
Do NOT generate multi-word expressions for the words.

Return JSON:
{
"words": ["word1","word2","word3"]
}`;
  }

  // DEFAULT PROMPT
  return `Generate 60 Spanish words strongly related to the category "${category}".

Rules:
* Only single Spanish nouns
* Avoid abstract concepts
* Avoid generic words
* No verbs
* No adjectives
* Words must represent real objects, people, places or things
* Do NOT generate multi-word expressions
* No compound nouns like "base de datos"

Return JSON:
{
"words": ["word1","word2","word3"]
}`;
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

// Main API endpoint - CALLS OPENROUTER
app.post('/api/generate-category', async (req, res) => {
  const { category } = req.body;

  console.log(`🔄 Generating words for category: "${category}"`);

  if (!category || typeof category !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid category' });
  }

  if (!process.env.OPENROUTER_API_KEY) {
    console.error('❌ OPENROUTER_API_KEY is not configured');
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    // Build specialized prompt based on category
    const prompt = buildPrompt(category);

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3001',
        'X-Title': 'Impostor App - Dev Server',
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 800, // Increased for 60 words
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ OpenRouter API error:', errorData);
      return res.status(response.status).json({
        error: `API Error: ${errorData.error?.message || response.statusText}`,
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return res.status(500).json({ error: 'No response from OpenRouter API' });
    }

    // Parse the JSON object with words array
    let words;
    try {
      const parsed = JSON.parse(content);
      words = parsed.words;
      if (!Array.isArray(words)) {
        throw new Error('Response is not an array');
      }
    } catch (parseError) {
      console.error('❌ Failed to parse AI response as JSON:', content);
      // Try to find JSON object in the content
      const match = content.match(/\{.*\}/s);
      if (match) {
        try {
          const parsed = JSON.parse(match[0]);
          words = parsed.words;
          if (!Array.isArray(words)) {
            throw new Error('Extracted response is not an array');
          }
          console.log('✅ Extracted JSON object from response');
        } catch (extractError) {
          console.error('❌ Failed to extract JSON object:', match[0]);
          return res.status(500).json({ error: 'Failed to parse AI response' });
        }
      } else {
        console.error('❌ No JSON object found in response');
        return res.status(500).json({ error: 'Failed to parse AI response' });
      }
    }

    // Filter out banned words
    words = words.filter(w => !bannedWords.includes(w.toLowerCase()));

    console.log(`✅ Generated ${words.length} words for "${category}"`);
    // Return words array (up to 30 as per contract)
    return res.status(200).json({ words: words.slice(0, 30) });
  } catch (error) {
    console.error('❌ Error generating category:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, '127.0.0.1', () => {
  console.log(`\n🚀 Local API server running on http://localhost:${PORT}`);
  console.log(`🤖 Using OPENROUTER API for real AI-generated categories\n`);
});
