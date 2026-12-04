import getEmailError from './getEmailError';

describe('getEmailError', () => {
    test('asks for an email when the field is empty', () => {
        expect(getEmailError('')).toBe('Enter your email address.');
        expect(getEmailError('   ')).toBe('Enter your email address.');
    });

    test('refuses spaces inside the email', () => {
        expect(getEmailError('bram ble@farm.com')).toBe("Email can't contain spaces.");
    });

    test('refuses an email without @', () => {
        expect(getEmailError('bramble.farm.com')).toBe('Enter a valid email address.');
    });

    test('refuses an email without a dot after @', () => {
        expect(getEmailError('bramble@farm')).toBe('Enter a valid email address.');
    });

    test('accepts a valid email', () => {
        expect(getEmailError('bramble@farm.com')).toBe('');
    });

    test('ignores spaces around the email', () => {
        expect(getEmailError('  bramble@farm.com  ')).toBe('');
    });
});
