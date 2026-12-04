import { useEffect, useState } from 'react';

import { getPlayerStats } from '../services';

import useReconnect from './useReconnect';

export default function useLeaderboardData() {
    const [players, setPlayers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const reloadData = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const loadedPlayers = await getPlayerStats();
            setPlayers(loadedPlayers);
        } catch (loadError) {
            setError(loadError);
        } finally {
            setIsLoading(false);
        }
    };

    useReconnect(reloadData);

    useEffect(() => {
        reloadData();
    }, []);

    return { players, isLoading, error, reloadData };
}
