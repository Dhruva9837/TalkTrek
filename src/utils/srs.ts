/**
 * Spaced Repetition Algorithm (Modified SM-2)
 * calculates the next review date based on user performance.
 * 
 * Quality: 0 (forgot) to 5 (perfect recall)
 */

export interface SRSStats {
  mastery_level: number;
  interval_days: number;
  easiness_factor: number;
}

export function calculateNextReview(
  quality: number,
  prevStats: SRSStats
): SRSStats {
  let { mastery_level, interval_days, easiness_factor } = prevStats;

  // Calculate Easiness Factor (EF)
  // EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  easiness_factor = Math.max(1.3, easiness_factor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

  if (quality >= 3) {
    // Correct response
    if (mastery_level === 0) {
      interval_days = 1;
    } else if (mastery_level === 1) {
      interval_days = 6;
    } else {
      interval_days = Math.round(interval_days * easiness_factor);
    }
    mastery_level += 1;
  } else {
    // Incorrect response
    mastery_level = 0;
    interval_days = 1;
  }

  return {
    mastery_level,
    interval_days,
    easiness_factor: parseFloat(easiness_factor.toFixed(2)),
  };
}

export function getNextReviewDate(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}
