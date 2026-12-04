import { useEffect, useState } from 'react';

import { getFriendships } from '../services';

import useReconnect from './useReconnect';

export default function useFriendsData(userId) {
    const [friendships, setFriendships] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const reloadFriends = async () => {
        setIsLoading(true);

        try {
            const loadedFriendships = await getFriendships();
            setError(null);

            setFriendships(loadedFriendships.map((friendship) => {
                const isIncoming = friendship.addressee.id === userId;

                return {
                    id: friendship.id,
                    status: friendship.status,
                    isIncoming,
                    friend: isIncoming ? friendship.requester : friendship.addressee,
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
            reloadFriends();
        }
    };

    useReconnect(handleReconnect);

    useEffect(() => {
        if (userId) {
            reloadFriends();
        } else {
            setFriendships([]);
            setError(null);
        }
    }, [userId]);

    const friends = friendships.filter((friendship) => friendship.status === 'ACCEPTED');
    const friendIds = friends.map((friendship) => friendship.friend.id);
    const requests = friendships.filter((friendship) => friendship.status === 'PENDING' && friendship.isIncoming);
    const sentRequests = friendships.filter((friendship) => friendship.status === 'PENDING' && !friendship.isIncoming);

    return { friends, friendIds, requests, sentRequests, isLoading, error, reloadFriends };
}
