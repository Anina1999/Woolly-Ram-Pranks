export default function getSortedPlayers(players, sortBy) {
    const sortedPlayers = [...players];

    if (sortBy === 'wins') {
        sortedPlayers.sort((a, b) => b.wins - a.wins);
    } else {
        sortedPlayers.sort((a, b) => {
            if (a.bestTimeSeconds === b.bestTimeSeconds) {
                return 0;
            }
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
