import { useRef, useState } from 'react';

import { searchProfiles } from '../services';

export default function useFriendSearch(myId, friendIds) {
    const [searchText, setSearchText] = useState('');
    const [searchedText, setSearchedText] = useState('');
    const [results, setResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [searchError, setSearchError] = useState('');
    const searchIdRef = useRef(0);

    const handleSearch = async () => {
        const text = searchText.trim();

        if (text === '' || isSearching) {
            return;
        }

        searchIdRef.current += 1;
        const searchId = searchIdRef.current;

        setIsSearching(true);
        setSearchError('');

        try {
            const foundPlayers = await searchProfiles(text, [myId, ...friendIds]);

            if (searchId !== searchIdRef.current) {
                return;
            }

            setResults(foundPlayers);
            setSearchedText(text);
        } catch {
            if (searchId !== searchIdRef.current) {
                return;
            }

            setResults([]);
            setSearchedText('');
            setSearchError("Couldn't search. Check your connection and try again.");
        } finally {
            if (searchId === searchIdRef.current) {
                setIsSearching(false);
            }
        }
    };

    const resetSearch = () => {
        searchIdRef.current += 1;
        setSearchText('');
        setSearchedText('');
        setResults([]);
        setIsSearching(false);
        setSearchError('');
    };

    return { searchText, setSearchText, searchedText, results, isSearching, searchError, handleSearch, resetSearch };
}
