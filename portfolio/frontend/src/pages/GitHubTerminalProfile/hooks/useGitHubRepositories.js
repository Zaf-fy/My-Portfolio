import { useState, useEffect, useMemo } from 'react';
import { getGitHubRepositories } from '../services/githubService';
import { rankRepositories } from '../utils/repositoryRanking';
import { githubProfileConfig } from '../config/githubProfileConfig';

export const useGitHubRepositories = (username = githubProfileConfig.username) => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRepos = async (ignoreCache = false) => {
    setLoading(true);
    setError(null);
    const controller = new AbortController();

    try {
      if (ignoreCache) {
        localStorage.removeItem(`github_cache_repos_${username}`);
      }
      const { data } = await getGitHubRepositories(username, controller.signal);
      setRepos(data || []);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load GitHub repositories');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, [username]);

  // Ranked Top 6 Repositories
  const topRepos = useMemo(() => {
    return rankRepositories(
      repos,
      githubProfileConfig.preferredRepositories,
      githubProfileConfig.repositoryLimit
    );
  }, [repos]);

  // Calculated Primary Language Frequency
  const topLanguage = useMemo(() => {
    if (!Array.isArray(repos) || repos.length === 0) return 'JavaScript';
    const langCounts = {};
    repos.forEach((r) => {
      if (r.language) {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      }
    });
    let topLang = 'JavaScript';
    let maxCount = 0;
    Object.entries(langCounts).forEach(([lang, count]) => {
      if (count > maxCount) {
        maxCount = count;
        topLang = lang;
      }
    });
    return topLang;
  }, [repos]);

  return { repos, topRepos, topLanguage, loading, error, refetch: () => fetchRepos(true) };
};
