import FriendsContext from './FriendsContext';

import useAuthContext from '../auth-context/useAuthContext';

import useFriendsData from '../../hooks/useFriendsData';

export default function FriendsProvider({ children }) {
    const { user } = useAuthContext();
    const friendsData = useFriendsData(user ? user.id : null);

    return (
        <FriendsContext.Provider value={friendsData}>
            {children}
        </FriendsContext.Provider>
    );
}
