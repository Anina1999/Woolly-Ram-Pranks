export default function getFriendRoomText(room) {
    if (room === null) {
        return 'Not in a room';
    }

    return `In a room · ${room.playerCount}/${room.maxPlayers}`;
}
