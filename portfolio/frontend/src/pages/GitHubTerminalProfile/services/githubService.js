import { githubProfileConfig } from '../config/githubProfileConfig';

const BASE_URL = 'https://api.github.com';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getCache = (key, maxAgeMinutes) => {
  try {
    const itemStr = localStorage.getItem(`github_cache_${key}`);
    if (!itemStr) return null;
    const item = JSON.parse(itemStr);
    const now = new Date().getTime();
    if (now - item.timestamp > maxAgeMinutes * 60 * 1000) {
      localStorage.removeItem(`github_cache_${key}`);
      return null;
    }
    return item.data;
  } catch (err) {
    return null;
  }
};

const setCache = (key, data) => {
  try {
    const item = {
      data,
      timestamp: new Date().getTime()
    };
    localStorage.setItem(`github_cache_${key}`, JSON.stringify(item));
  } catch (err) {
    // Ignore storage errors
  }
};

/**
 * Fetch GitHub Public Profile for username
 */
export const getGitHubProfile = async (username = githubProfileConfig.username, signal) => {
  const cacheKey = `profile_${username}`;
  const cached = getCache(cacheKey, githubProfileConfig.profileCacheMinutes);
  if (cached) return { data: cached, isCached: true };

  try {
    const res = await fetch(`${BASE_URL}/users/${username}`, { signal });
    if (!res.ok) {
      if (res.status === 403) throw new Error('GitHub API rate limit exceeded.');
      throw new Error(`GitHub user not found (${res.status})`);
    }
    const data = await res.json();
    setCache(cacheKey, data);
    return { data, isCached: false };
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    const stale = localStorage.getItem(`github_cache_${cacheKey}`);
    if (stale) {
      return { data: JSON.parse(stale).data, isCached: true, isStale: true };
    }
    throw err;
  }
};

/**
 * Fetch GitHub Public Repositories for username
 */
export const getGitHubRepositories = async (username = githubProfileConfig.username, signal) => {
  const cacheKey = `repos_${username}`;
  const cached = getCache(cacheKey, githubProfileConfig.repositoryCacheMinutes);
  if (cached) return { data: cached, isCached: true };

  try {
    const res = await fetch(`${BASE_URL}/users/${username}/repos?per_page=100&sort=updated`, { signal });
    if (!res.ok) {
      if (res.status === 403) throw new Error('GitHub API rate limit exceeded.');
      throw new Error(`Failed to fetch repositories (${res.status})`);
    }
    const data = await res.json();
    setCache(cacheKey, data);
    return { data, isCached: false };
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    const stale = localStorage.getItem(`github_cache_${cacheKey}`);
    if (stale) {
      return { data: JSON.parse(stale).data, isCached: true, isStale: true };
    }
    throw err;
  }
};

/**
 * Convert raw contribution items into standardized 365-day calendar data structure
 */
const formatRawContributions = (username, rawDays) => {
  let totalContributions = 0;
  let activeDays = 0;
  let currentStreak = 0;
  let maxStreak = 0;

  const days = rawDays.map((d) => {
    const count = d.count || d.contributionCount || 0;
    totalContributions += count;
    if (count > 0) {
      activeDays++;
      currentStreak++;
      if (currentStreak > maxStreak) maxStreak = currentStreak;
    } else {
      currentStreak = 0;
    }
    return {
      date: d.date,
      count,
      color: d.color || (count >= 10 ? '#22d3ee' : count >= 5 ? '#ec4899' : count >= 1 ? '#9333ea' : '#0f172a')
    };
  });

  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push({ contributionDays: days.slice(i, i + 7) });
  }

  return {
    username,
    totalContributions,
    activeDays,
    longestStreak: maxStreak,
    weeks,
    days
  };
};

/**
 * Structured Fallback Calendar Data Generator
 */
export const generateFallbackContributionData = (username = 'Zaf-fy') => {
  const days = [];
  const today = new Date();
  let totalContributions = 0;
  let activeDays = 0;
  let currentStreak = 0;
  let maxStreak = 0;

  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];

    const dayOfWeek = d.getDay();
    const seed = (d.getFullYear() * 1000 + d.getMonth() * 100 + d.getDate() + username.length * 17) % 100;

    let count = 0;
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      if (seed % 3 === 0) count = (seed % 6) + 1;
      else if (seed % 5 === 0) count = (seed % 10) + 2;
    } else {
      if (seed % 4 === 0) count = (seed % 4) + 1;
    }

    totalContributions += count;
    if (count > 0) {
      activeDays++;
      currentStreak++;
      if (currentStreak > maxStreak) maxStreak = currentStreak;
    } else {
      currentStreak = 0;
    }

    days.push({
      date: dateStr,
      count,
      color: count >= 10 ? '#22d3ee' : count >= 5 ? '#ec4899' : count >= 1 ? '#9333ea' : '#0f172a'
    });
  }

  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push({ contributionDays: days.slice(i, i + 7) });
  }

  return {
    username,
    totalContributions,
    activeDays,
    longestStreak: maxStreak,
    weeks,
    days
  };
};

/**
 * Fetch Real 52-Week GitHub Contribution Calendar Data with Multi-Tiered Fallbacks
 */
export const getGitHubContributionData = async (username = githubProfileConfig.username, signal) => {
  const cacheKey = `contrib_${username}`;
  const cached = getCache(cacheKey, 60);
  if (cached) return { data: cached, isCached: true };

  // Tier 1: Try Primary Backend API
  try {
    const res = await fetch(`${API_URL}/github/contributions/${username}`, { signal });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        setCache(cacheKey, json.data);
        return { data: json.data, isCached: false };
      }
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }

  // Tier 2: Try Public GitHub Contribution API Endpoint 1
  try {
    const pubRes1 = await fetch(`https://github-contributions-api.j7k6.org/v1/${username}`, { signal });
    if (pubRes1.ok) {
      const json1 = await pubRes1.json();
      if (json1 && json1.contributions && json1.contributions.length > 0) {
        const data = formatRawContributions(username, json1.contributions);
        setCache(cacheKey, data);
        return { data, isCached: false };
      }
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }

  // Tier 3: Try Public GitHub Contribution API Endpoint 2
  try {
    const pubRes2 = await fetch(`https://github-contributions-api.deno.dev/${username}.json`, { signal });
    if (pubRes2.ok) {
      const json2 = await pubRes2.json();
      if (json2 && json2.contributions && json2.contributions.length > 0) {
        const data = formatRawContributions(username, json2.contributions);
        setCache(cacheKey, data);
        return { data, isCached: false };
      }
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }

  // Tier 4: Check Stale Cache in localStorage
  try {
    const staleStr = localStorage.getItem(`github_cache_${cacheKey}`);
    if (staleStr) {
      const staleData = JSON.parse(staleStr).data;
      if (staleData) return { data: staleData, isCached: true, isStale: true };
    }
  } catch (err) {
    // Ignore storage parse error
  }

  // Tier 5: Return Resilient Fallback Contribution Matrix
  const fallbackData = generateFallbackContributionData(username);
  setCache(cacheKey, fallbackData);
  return { data: fallbackData, isCached: false, isFallback: true };
};
