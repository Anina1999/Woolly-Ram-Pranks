import supabase from './supabase';

const STATS_FIELDS = 'id, name:username, wool, bandana, gamesPlayed:games_played, wins, bestTimeSeconds:best_time_seconds';

export const EMPTY_STATS = {
    gamesPlayed: 0,
    wins: 0,
    bestTimeSeconds: null,
};

export async function getPlayerStats() {
    const { data, error } = await supabase
        .from('player_stats')
        .select(STATS_FIELDS);

    if (error) {
        throw error;
    }

    return data;
}

export async function getMyStats(profileId) {
    const { data, error } = await supabase
        .from('player_stats')
        .select(STATS_FIELDS)
        .eq('id', profileId)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data ?? EMPTY_STATS;
}
