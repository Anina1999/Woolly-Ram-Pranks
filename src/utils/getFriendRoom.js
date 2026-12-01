import getRoomPlayers from './getRoomPlayers';

export default function getFriendRoom(friendId, rooms, players) {
    const player = players.find((roomPlayer) => roomPlayer.profileId === friendId);
    const room = rooms.find((playerRoom) => playerRoom.id === player?.roomId);

    if (!room) {
        return null;
    }

    return {
        playerCount: getRoomPlayers(players, room.id).length,
        maxPlayers: room.maxPlayers,
    };
}
