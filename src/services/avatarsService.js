import { File } from 'expo-file-system';

import supabase from './supabase';

export async function uploadAvatar(userId, photo) {
    const path = `${userId}/avatar.jpg`;
    const fileData = await new File(photo.uri).arrayBuffer();

    const { error } = await supabase.storage
        .from('avatars')
        .upload(path, fileData, {
            contentType: photo.mimeType ?? 'image/jpeg',
            upsert: true,
        });

    if (error) {
        throw error;
    }

    const { data } = supabase.storage.from('avatars').getPublicUrl(path);

    return `${data.publicUrl}?v=${Date.now()}`;
}
