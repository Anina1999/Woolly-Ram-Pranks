import supabase from './supabase';

const PROFILE_FIELDS = 'id, name:username, wool, bandana, avatarUrl:avatar_url';

export async function getProfile(profileId) {
    const { data, error } = await supabase
        .from('profiles')
        .select(PROFILE_FIELDS)
        .eq('id', profileId)
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function updateAvatarUrl(profileId, avatarUrl) {
    const { data, error } = await supabase
        .from('profiles')
        .update({ avatar_url: avatarUrl })
        .eq('id', profileId)
        .select(PROFILE_FIELDS)
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function searchProfiles(text, excludedIds) {
    const pattern = `%${text.replace(/[\\%_*]/g, '\\$&')}%`;

    const { data, error } = await supabase
        .from('profiles')
        .select('id, name:username, wool, bandana')
        .ilike('username', pattern)
        .not('id', 'in', `(${excludedIds.join(',')})`)
        .order('username')
        .limit(10);

    if (error) {
        throw error;
    }

    return data;
}

export async function isUsernameTaken(username) {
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
