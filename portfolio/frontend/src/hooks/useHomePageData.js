import { useFetch } from './useFetch';
import { fetchHomeData } from '../services/api';

export const useHomePageData = (overrideData) => {
  const { data: apiData, loading, error, refetch } = useFetch(fetchHomeData);

  const data = overrideData || apiData;

  return {
    data,
    loading: !overrideData && loading,
    error: !overrideData && error && !data ? error : null,
    refetch
  };
};
