import supabase from './supabase';

export async function getProfile(profileId) {
    const { data, error } = await supabase
        .from('profiles')
        .select('id, name:username, wool, bandana, avatarUrl:avatar_url')
        .eq('id', profileId)
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function isUsernameTaken(username) {
    // In ilike _ means "any character", so it is escaped to match only a real _
    const pattern = username.replace(/_/g, '\\_');

    const { data, error } = await supabase
        .from('profiles')
        .select('id')
        .ilike('username', pattern)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data !== null;
}
