/**
 * Custom Repository Ranking Algorithm
 * Scores and selects top public repositories based on stars, forks, recency, description, and live demo availability.
 */
export const rankRepositories = (repos = [], preferredRepositories = [], limit = 6) => {
  if (!Array.isArray(repos)) return [];

  // Filter out forks (unless too few repos), archived, disabled
  const eligibleRepos = repos.filter(
    (repo) => !repo.archived && !repo.disabled
  );

  const nonForks = eligibleRepos.filter((repo) => !repo.fork);
  const pool = nonForks.length >= 3 ? nonForks : eligibleRepos;

  // Calculate score for each repository
  const scored = pool.map((repo) => {
    const stars = repo.stargazers_count || 0;
    const forks = repo.forks_count || 0;
    const watchers = repo.watchers_count || 0;
    const hasDesc = repo.description && repo.description.trim().length > 0 ? 15 : 0;
    const hasDemo = repo.homepage && repo.homepage.trim().length > 0 ? 20 : 0;

    // Recency bonus (updated in last 90 days)
    const lastUpdate = new Date(repo.updated_at || repo.pushed_at).getTime();
    const daysOld = (Date.now() - lastUpdate) / (1000 * 60 * 60 * 24);
    const recencyBonus = Math.max(0, 25 - daysOld * 0.2);

    const totalScore = stars * 10 + forks * 5 + watchers * 2 + hasDesc + hasDemo + recencyBonus;

    return { ...repo, rankingScore: totalScore };
  });

  // Sort descending by rankingScore
  scored.sort((a, b) => b.rankingScore - a.rankingScore);

  // Apply preferredRepositories manual overrides if specified
  if (Array.isArray(preferredRepositories) && preferredRepositories.length > 0) {
    const preferredSet = new Set(preferredRepositories.map((name) => name.toLowerCase()));
    const preferred = [];
    const rest = [];

    scored.forEach((repo) => {
      if (preferredSet.has(repo.name.toLowerCase())) {
        preferred.push(repo);
      } else {
        rest.push(repo);
      }
    });

    return [...preferred, ...rest].slice(0, limit);
  }

  return scored.slice(0, limit);
};
