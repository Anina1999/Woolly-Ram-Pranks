import { useEffect, useState } from 'react';

import { getPlayers, getRooms } from '../services';

import useReconnect from './useReconnect';

export default function useRoomsData(userId) {
    const [rooms, setRooms] = useState([]);
    const [players, setPlayers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const reloadData = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const [loadedRooms, loadedPlayers] = await Promise.all([getRooms(), getPlayers()]);

            setRooms(loadedRooms);
            setPlayers(loadedPlayers.map((player) => {
                const isHost = loadedRooms.some((room) => room.id === player.roomId && room.hostId === player.profileId);

                return {
                    ...player,
                    host: isHost,
                    ready: isHost || player.ready,
                    you: player.profileId === userId,
                };
            }));
        } catch (loadError) {
            setError(loadError);
        } finally {
            setIsLoading(false);
        }
    };

    const handleReconnect = () => {
        if (userId) {
            reloadData();
        }
    };

    useReconnect(handleReconnect);

    useEffect(() => {
        if (userId) {
            reloadData();
        } else {
            setRooms([]);
            setPlayers([]);
            setError(null);
        }
    }, [userId]);

    return { rooms, players, isLoading, error, reloadData };
}
