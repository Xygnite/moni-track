export type Mood = 'sleepy' | 'happy' | 'proud' | 'worried';

/** Moni's face for the month. Over budget only looks a little worried: people avoid apps that scold them. */
export function mascotMood(spent: number, budget: number): Mood {
  if (spent <= 0) return 'sleepy';
  if (budget <= 0) return 'happy';
  const ratio = spent / budget;
  if (ratio < 0.8) return 'happy';
  if (ratio <= 1) return 'proud';
  return 'worried';
}

export const MOOD_MESSAGES: Record<Mood, string> = {
  sleepy: 'A fresh month! Tap + when you spend 🌱',
  happy: 'Nicely on track. Keep logging 🌱',
  proud: 'Close to your plan and still inside it ✨',
  worried: 'Over the plan this month. That happens, next month is fresh 💧',
};
