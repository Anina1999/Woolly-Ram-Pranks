import getJoinErrorText, { JOIN_ERROR_TEXTS } from './getJoinErrorText';

describe('getJoinErrorText', () => {
    test('tells the player to leave their room first when they are already in one', () => {
        expect(getJoinErrorText({ code: '23505' })).toBe("You're already in a room. Leave it first, then try again.");
    });

    test('shows the text for each reason the server refuses a join', () => {
        Object.keys(JOIN_ERROR_TEXTS).forEach((reason) => {
            expect(getJoinErrorText({ code: 'P0001', message: reason })).toBe(JOIN_ERROR_TEXTS[reason]);
        });
    });

    test('shows a general text for a refusal reason it does not know', () => {
        expect(getJoinErrorText({ code: 'P0001', message: 'ROOM_CLOSED' })).toBe("Couldn't join the room. Try again.");
    });

    test('asks to check the connection when the server could not be reached', () => {
        expect(getJoinErrorText(new TypeError('Network request failed'))).toBe(
            "Couldn't reach the farm. Check your connection and try again."
        );
    });
});
