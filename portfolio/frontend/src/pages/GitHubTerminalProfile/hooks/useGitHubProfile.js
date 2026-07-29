import { useState, useEffect } from 'react';
import { getGitHubProfile } from '../services/githubService';
import { githubProfileConfig } from '../config/githubProfileConfig';

export const useGitHubProfile = (username = githubProfileConfig.username) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [lastSync, setLastSync] = useState(null);

  const fetchProfile = async (ignoreCache = false) => {
    setLoading(true);
    setError(null);
    setIsRateLimited(false);
    const controller = new AbortController();

    try {
      if (ignoreCache) {
        localStorage.removeItem(`github_cache_profile_${username}`);
      }
      const { data, isCached } = await getGitHubProfile(username, controller.signal);
      setProfile(data);
      setLastSync(new Date());
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load GitHub profile');
        if (err.message?.includes('rate limit')) {
          setIsRateLimited(true);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [username]);

  return { profile, loading, error, isRateLimited, lastSync, refetch: () => fetchProfile(true) };
};
