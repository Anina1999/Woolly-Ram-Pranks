import { useState } from 'react';

import { searchProfiles } from '../services';

export default function useFriendSearch(myId, friendIds) {
    const [searchText, setSearchText] = useState('');
    const [searchedText, setSearchedText] = useState('');
    const [results, setResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [searchError, setSearchError] = useState('');

    const handleSearch = async () => {
        const text = searchText.trim();

        if (text === '' || isSearching) {
            return;
        }

        setIsSearching(true);
        setSearchError('');

        try {
            const foundPlayers = await searchProfiles(text, [myId, ...friendIds]);
            setResults(foundPlayers);
            setSearchedText(text);
        } catch {
            setResults([]);
            setSearchedText('');
            setSearchError("Couldn't search. Check your connection and try again.");
        } finally {
            setIsSearching(false);
        }
    };

    const resetSearch = () => {
        setSearchText('');
        setSearchedText('');
        setResults([]);
        setSearchError('');
    };

    return { searchText, setSearchText, searchedText, results, isSearching, searchError, handleSearch, resetSearch };
}
