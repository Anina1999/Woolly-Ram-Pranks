import formatRoomCode, { ROOM_CODE_LENGTH } from './formatRoomCode';

describe('formatRoomCode', () => {
    test('returns an empty string for empty text', () => {
        expect(formatRoomCode('')).toBe('');
    });

    test('keeps up to 3 characters without a dash', () => {
        expect(formatRoomCode('ab')).toBe('AB');
        expect(formatRoomCode('abc')).toBe('ABC');
    });

    test('adds a dash after the third character', () => {
        expect(formatRoomCode('abc1')).toBe('ABC-1');
        expect(formatRoomCode('abc1234')).toBe('ABC-1234');
    });

    test('makes letters uppercase', () => {
        expect(formatRoomCode('xyz9876')).toBe('XYZ-9876');
    });

    test('removes spaces, dashes and other symbols', () => {
        expect(formatRoomCode(' ab-c 12!34 ')).toBe('ABC-1234');
    });

    test('keeps the dash in a code that is pasted again', () => {
        expect(formatRoomCode('ABC-1234')).toBe('ABC-1234');
    });

    test('cuts a long code to the full room code length', () => {
        const code = formatRoomCode('abc123456789');

        expect(code).toBe('ABC-1234');
        expect(code).toHaveLength(ROOM_CODE_LENGTH);
    });
});
