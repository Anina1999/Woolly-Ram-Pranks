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

export async function acceptFriendRequest(friendshipId) {
    const { error } = await supabase
        .from('friendships')
        .update({ status: 'ACCEPTED' })
        .eq('id', friendshipId);

    if (error) {
        throw error;
    }
}

export async function deleteFriendship(friendshipId) {
    const { error } = await supabase
        .from('friendships')
        .delete()
        .eq('id', friendshipId);

    if (error) {
        throw error;
    }
}

export async function sendFriendRequest(profileId) {
    const { data, error } = await supabase.rpc('send_friend_request', { p_addressee_id: profileId });

    if (error) {
        throw error;
    }

    return data;
}
