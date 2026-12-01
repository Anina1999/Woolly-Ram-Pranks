export default function getFriendshipLabel(profileId, friendIds, requests, sentRequests) {
    if (friendIds.includes(profileId)) {
        return 'Friends';
    }

    if (sentRequests.some((request) => request.friend.id === profileId)) {
        return 'Sent';
    }

    if (requests.some((request) => request.friend.id === profileId)) {
        return 'Wants to be friends';
    }

    return '';
}
