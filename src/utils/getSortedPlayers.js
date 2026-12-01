export default function getSortedPlayers(players, sortBy) {
    const sortedPlayers = [...players];

    if (sortBy === 'wins') {
        sortedPlayers.sort((a, b) => b.wins - a.wins);
    } else {
        sortedPlayers.sort((a, b) => {
            if (a.bestTimeSeconds === b.bestTimeSeconds) {
                return 0;
            }
            // A player without a win has no best time, so they go to the end
            if (a.bestTimeSeconds === null) {
                return 1;
            }
            if (b.bestTimeSeconds === null) {
                return -1;
            }
            return a.bestTimeSeconds - b.bestTimeSeconds;
        });
    }

    return sortedPlayers;
}
