import { Word, WordState } from '../types';

/**
 * Calculates words that need reviewing today under Spaced Repetition guidelines (SRS).
 * Rules:
 *  - Mastered (streak >= 10): Excluded
 *  - Priority high: Never seen (lastSeen === null)
 *  - Priority high: Errors exceed streak (errors > streak)
 *  - Priority medium: Not seen in 3+ days (lastSeen diff >= 3 days)
 *  - Priority medium: Weak streak (streak < 3)
 */
export function getSrsReviewWords(
  words: Word[],
  wordStates: Record<string, WordState>
): Word[] {
  const now = new Date();
  
  const scoredWords = words.map((word) => {
    const state = wordStates[word.en] || {
      lastSeen: null,
      errors: 0,
      streak: 0,
      mastered: false,
      hard: false,
    };

    // Rule: mastered words are skipped for badge
    if (state.streak >= 10 || state.mastered) {
      return { word, score: -1 };
    }

    let priorityScore = 0;

    // Never seen gets highest priority
    if (state.lastSeen === null) {
      priorityScore += 100;
    } else {
      // Parse days since last seen
      const lastSeenDate = new Date(state.lastSeen);
      const diffTime = Math.abs(now.getTime() - lastSeenDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays >= 3) {
        priorityScore += 30; // Medium priority
      }
    }

    // Errors exceed streak (Priority High)
    if (state.errors > state.streak) {
      priorityScore += 50;
    }

    // Weak streak (Priority Medium)
    if (state.streak < 3) {
      priorityScore += 20;
    }

    // Ensure hard words also get a slight priority boost
    if (state.hard) {
      priorityScore += 15;
    }

    return { word, score: priorityScore };
  });

  // Filter out non-review (mastered) words, sort desc by priorityScore, take first 15
  return scoredWords
    .filter((sw) => sw.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((sw) => sw.word)
    .slice(0, 15);
}

/**
 * Weighted Adaptive Selection for PLAY 6 (Mixed Dojo).
 * Weight formula: weight = (errors + 1) / (streak + 1).
 * Shuffle weighted: Words with higher error histories have exponentially higher selection rates.
 */
export function getAdaptiveMixedWords(
  words: Word[],
  wordStates: Record<string, WordState>,
  count: number = 9
): Word[] {
  // Compute weights
  const weighted = words.map((word) => {
    const state = wordStates[word.en] || {
      lastSeen: null,
      errors: 0,
      streak: 0,
      mastered: false,
      hard: false,
    };
    const errors = state.errors || 0;
    const streak = state.streak || 0;
    const weight = (errors + 1) / (streak + 1);
    return { word, weight };
  });

  // Multi-choice selection slot using roulette-wheel/stochastic selection
  const selected: Word[] = [];
  const pool = [...weighted];

  for (let i = 0; i < count && pool.length > 0; i++) {
    const totalWeight = pool.reduce((acc, val) => acc + val.weight, 0);
    if (totalWeight === 0) {
      // fallback to regular random splice if all weights are zero
      const idx = Math.floor(Math.random() * pool.length);
      selected.push(pool[idx].word);
      pool.splice(idx, 1);
      continue;
    }

    let target = Math.random() * totalWeight;
    let index = 0;

    for (let j = 0; j < pool.length; j++) {
      target -= pool[j].weight;
      if (target <= 0) {
        index = j;
        break;
      }
    }

    selected.push(pool[index].word);
    pool.splice(index, 1);
  }

  return selected;
}

/**
 * Fisher-Yates array shuffler.
 */
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
