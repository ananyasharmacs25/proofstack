export function calculateScore(repos: number, followers: number, accountAge: number, bounties: number = 0): number {
  return repos * 2 + followers * 3 + accountAge * 5 + bounties * 10;
}

export function calculateLevel(repos: number, followers: number, accountAge: number, bounties: number = 0): number {
  const score = calculateScore(repos, followers, accountAge, bounties);
  if (score >= 500) return 10;
  if (score >= 400) return 9;
  if (score >= 300) return 8;
  if (score >= 200) return 7;
  if (score >= 150) return 6;
  if (score >= 100) return 5;
  if (score >= 70) return 4;
  if (score >= 40) return 3;
  if (score >= 20) return 2;
  return 1;
}

export function getLevelProgress(repos: number, followers: number, accountAge: number, bounties: number = 0): number {
  const score = calculateScore(repos, followers, accountAge, bounties);
  const thresholds = [0, 20, 40, 70, 100, 150, 200, 300, 400, 500];
  const level = calculateLevel(repos, followers, accountAge, bounties);
  if (level === 10) return 100;
  const current = thresholds[level - 1];
  const next = thresholds[level];
  return Math.round(((score - current) / (next - current)) * 100);
}