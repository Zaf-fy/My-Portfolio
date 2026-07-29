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
 * Fetch Real 52-Week GitHub Contribution Calendar Data from Server API
 */
export const getGitHubContributionData = async (username = githubProfileConfig.username, signal) => {
  const cacheKey = `contrib_${username}`;
  const cached = getCache(cacheKey, 60);
  if (cached) return { data: cached, isCached: true };

  try {
    const res = await fetch(`${API_URL}/github/contributions/${username}`, { signal });
    if (!res.ok) {
      throw new Error(`Failed to fetch contribution data (${res.status})`);
    }
    const json = await res.json();
    if (json.success && json.data) {
      setCache(cacheKey, json.data);
      return { data: json.data, isCached: false };
    }
    throw new Error('Invalid contribution data format');
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    const stale = localStorage.getItem(`github_cache_${cacheKey}`);
    if (stale) {
      return { data: JSON.parse(stale).data, isCached: true, isStale: true };
    }
    throw err;
  }
};
