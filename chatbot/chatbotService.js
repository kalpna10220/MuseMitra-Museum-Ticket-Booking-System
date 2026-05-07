const path = require('path');
const intentsData = require(path.join(__dirname, 'intents', 'intents.json'));
const fallbackData = require(path.join(__dirname, 'responses', 'responses.json'));

/**
 * Tokenize and normalize input text
 */
const tokenize = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // Remove punctuation
    .split(/\s+/)
    .filter((word) => word.length > 0);
};

/**
 * Calculate a match score between user input and an intent's patterns
 * Returns a score from 0 to 1
 */
const calculateScore = (inputTokens, patterns) => {
  let bestScore = 0;

  for (const pattern of patterns) {
    const patternTokens = tokenize(pattern);
    let matchCount = 0;

    for (const pToken of patternTokens) {
      // Exact token match only — no substring matching
      if (inputTokens.includes(pToken)) {
        matchCount++;
      }
    }

    // Score = matched tokens / total pattern tokens
    // Bonus: longer patterns that fully match are more specific
    const rawScore = patternTokens.length > 0 ? matchCount / patternTokens.length : 0;
    const lengthBonus = rawScore >= 1.0 && patternTokens.length > 1 ? 0.1 : 0;
    const score = Math.min(1, rawScore + lengthBonus);
    bestScore = Math.max(bestScore, score);
  }

  return bestScore;
};

/**
 * Get a random response from an array
 */
const getRandomResponse = (responses) => {
  return responses[Math.floor(Math.random() * responses.length)];
};

/**
 * Main function: match user message to an intent and return a response
 */
const getResponse = (message) => {
  const inputTokens = tokenize(message);

  if (inputTokens.length === 0) {
    return {
      response: getRandomResponse(fallbackData.fallback),
      intent: 'unknown',
    };
  }

  let bestIntent = null;
  let bestScore = 0;
  const THRESHOLD = 0.6; // Minimum score to consider a match

  for (const intent of intentsData.intents) {
    const score = calculateScore(inputTokens, intent.patterns);
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore >= THRESHOLD) {
    return {
      response: getRandomResponse(bestIntent.responses),
      intent: bestIntent.tag,
    };
  }

  // No match found — return fallback
  return {
    response: getRandomResponse(fallbackData.fallback),
    intent: 'unknown',
  };
};

module.exports = { getResponse, tokenize, calculateScore };
