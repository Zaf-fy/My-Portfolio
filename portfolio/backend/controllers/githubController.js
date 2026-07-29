// In-memory server cache (30 mins TTL)
const contributionCache = new Map();

/**
 * Controller: GET /api/github/contributions/:username
 * Fetches real 52-week GitHub contribution data securely without exposing tokens to frontend.
 * Uses native Node.js fetch (No external npm packages required).
 */
exports.getGitHubContributions = async (req, res) => {
  try {
    const username = req.params.username || 'Zaf-fy';
    const cacheKey = `contrib_${username}`;

    // Check memory cache
    if (contributionCache.has(cacheKey)) {
      const cached = contributionCache.get(cacheKey);
      if (Date.now() - cached.timestamp < 30 * 60 * 1000) {
        return res.status(200).json({ success: true, isCached: true, data: cached.data });
      }
    }

    const githubToken = process.env.GITHUB_TOKEN || process.env.GITHUB_PAT;

    // Approach 1: Official GitHub GraphQL API if GITHUB_TOKEN is configured in backend/.env
    if (githubToken) {
      const query = `
        query($username: String!) {
          user(login: $username) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    color
                  }
                }
              }
            }
          }
        }
      `;

      try {
        const gqlRes = await fetch('https://api.github.com/graphql', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${githubToken}`,
            'Content-Type': 'application/json',
            'User-Agent': 'NodeJS-Backend-App'
          },
          body: JSON.stringify({ query, variables: { username } })
        });

        if (gqlRes.ok) {
          const json = await gqlRes.json();
          const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
          if (calendar) {
            let activeDaysCount = 0;
            let currentStreak = 0;
            let maxStreak = 0;

            const days = [];
            calendar.weeks.forEach((week) => {
              week.contributionDays.forEach((day) => {
                const count = day.contributionCount || 0;
                if (count > 0) {
                  activeDaysCount++;
                  currentStreak++;
                  if (currentStreak > maxStreak) maxStreak = currentStreak;
                } else {
                  currentStreak = 0;
                }
                days.push({
                  date: day.date,
                  count,
                  color: day.color
                });
              });
            });

            const resultData = {
              username,
              totalContributions: calendar.totalContributions || 0,
              activeDays: activeDaysCount,
              longestStreak: maxStreak,
              weeks: calendar.weeks,
              days
            };

            contributionCache.set(cacheKey, { data: resultData, timestamp: Date.now() });
            return res.status(200).json({ success: true, isCached: false, data: resultData });
          }
        }
      } catch (gqlErr) {
        console.warn(`[GITHUB_GRAPHQL_WARN] GraphQL API failed, falling back to public parser:`, gqlErr.message);
      }
    }

    // Approach 2: Server-side public contribution parser fallback
    try {
      const pubRes = await fetch(`https://github-contributions-api.j7k6.org/v1/${username}`, {
        headers: { 'User-Agent': 'NodeJS-Backend-App' }
      });

      if (pubRes.ok) {
        const json = await pubRes.json();
        if (json && json.contributions) {
          const rawDays = json.contributions;
          let totalCount = 0;
          let activeDaysCount = 0;
          let currentStreak = 0;
          let maxStreak = 0;

          const days = rawDays.map((d) => {
            const count = d.count || 0;
            totalCount += count;
            if (count > 0) {
              activeDaysCount++;
              currentStreak++;
              if (currentStreak > maxStreak) maxStreak = currentStreak;
            } else {
              currentStreak = 0;
            }
            return {
              date: d.date,
              count,
              color: d.color
            };
          });

          // Group into 52 weeks
          const weeks = [];
          for (let i = 0; i < days.length; i += 7) {
            weeks.push({ contributionDays: days.slice(i, i + 7) });
          }

          const resultData = {
            username,
            totalContributions: totalCount,
            activeDays: activeDaysCount,
            longestStreak: maxStreak,
            weeks,
            days
          };

          contributionCache.set(cacheKey, { data: resultData, timestamp: Date.now() });
          return res.status(200).json({ success: true, isCached: false, data: resultData });
        }
      }
    } catch (pubErr) {
      console.warn(`[GITHUB_PUBLIC_WARN] Public contribution parser failed:`, pubErr.message);
    }

    // Return stale cache if available
    if (contributionCache.has(cacheKey)) {
      const cached = contributionCache.get(cacheKey);
      return res.status(200).json({ success: true, isCached: true, isStale: true, data: cached.data });
    }

    return res.status(500).json({
      success: false,
      message: `Failed to fetch GitHub contribution data for @${username}`
    });
  } catch (err) {
    console.error('getGitHubContributions error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
