import { useContext } from 'react';

import FriendsContext from './FriendsContext';

export default function useFriendsContext() {
    return useContext(FriendsContext);
}
