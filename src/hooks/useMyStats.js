import { useEffect, useState } from 'react';

import { getMyStats } from '../services';

import useReconnect from './useReconnect';

export default function useMyStats(userId) {
    const [stats, setStats] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const reloadStats = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const loadedStats = await getMyStats(userId);
            setStats(loadedStats);
        } catch (loadError) {
            setError(loadError);
        } finally {
            setIsLoading(false);
        }
    };

    useReconnect(reloadStats);

    useEffect(() => {
        reloadStats();
    }, [userId]);

    return { stats, isLoading, error, reloadStats };
}
