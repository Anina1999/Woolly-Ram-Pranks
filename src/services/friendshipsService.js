import supabase from './supabase';

export async function getFriendships() {
    const { data, error } = await supabase
        .from('friendships')
        .select(`
            id, status,
            requester:profiles!requester_id(id, name:username, wool, bandana),
            addressee:profiles!addressee_id(id, name:username, wool, bandana)
        `)
        .order('created_at');

    if (error) {
        throw error;
    }

    return data;
}
