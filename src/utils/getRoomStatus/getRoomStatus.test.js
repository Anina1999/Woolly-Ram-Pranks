import getRoomStatus from './getRoomStatus';

const HOST = { name: 'Bramble', ready: true };

describe('getRoomStatus', () => {
    test('asks a guest who is not ready to tap I’m ready', () => {
        const players = [HOST, { name: 'Curly', ready: false }];

        expect(getRoomStatus(players, HOST, false, false, true)).toBe('Tap “I’m ready” when you’re set.');
    });

    test('asks for at least one more player when the host is alone', () => {
        expect(getRoomStatus([HOST], HOST, true, true, false)).toBe('Invite at least one friend to start.');
    });

    test('lists the players who are not ready yet', () => {
        const players = [HOST, { name: 'Curly', ready: false }, { name: 'Fleecy', ready: false }];

        expect(getRoomStatus(players, HOST, true, true, true)).toBe('Waiting for Curly, Fleecy to be ready…');
    });

    test('tells the host to start when everyone is ready', () => {
        const players = [HOST, { name: 'Curly', ready: true }, { name: 'Fleecy', ready: true }];

        expect(getRoomStatus(players, HOST, true, true, true)).toBe('Everyone is ready. Start with 3 players!');
    });

    test('tells a ready guest to wait for the host when everyone is ready', () => {
        const players = [HOST, { name: 'Curly', ready: true }];

        expect(getRoomStatus(players, HOST, false, true, true)).toBe('Waiting for Bramble to start…');
    });
});
