import getRoomPlayers from './getRoomPlayers';

export default function getFriendRoomText(friendId, rooms, players) {
    const player = players.find((roomPlayer) => roomPlayer.profileId === friendId);
    const room = rooms.find((playerRoom) => playerRoom.id === player?.roomId);

    if (!room) {
        return 'Not in a room';
    }

    const playerCount = getRoomPlayers(players, room.id).length;

    return `In a room · ${playerCount}/${room.maxPlayers}`;
}
