import FriendsContext from './FriendsContext';

import useAuthContext from '../auth-context/useAuthContext';

import { acceptFriendRequest, deleteFriendship, sendFriendRequest } from '../../services';

import useFriendsData from '../../hooks/useFriendsData';

export default function FriendsProvider({ children }) {
    const { user } = useAuthContext();
    const friendsData = useFriendsData(user ? user.id : null);

    const addFriend = async (profileId) => {
        await sendFriendRequest(profileId);
        await friendsData.reloadFriends();
    };

    const acceptRequest = async (friendshipId) => {
        await acceptFriendRequest(friendshipId);
        await friendsData.reloadFriends();
    };

    const removeFriendship = async (friendshipId) => {
        await deleteFriendship(friendshipId);
        await friendsData.reloadFriends();
    };

    return (
        <FriendsContext.Provider value={{ ...friendsData, addFriend, acceptRequest, removeFriendship }}>
            {children}
        </FriendsContext.Provider>
    );
}
