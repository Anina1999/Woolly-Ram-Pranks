import validateRegister from './validateRegister';

const VALID_FORM = {
    username: 'Bramble',
    email: 'bramble@farm.com',
    password: 'woolly123',
    confirmPassword: 'woolly123',
};

describe('validateRegister', () => {
    test('returns no errors for a valid form', () => {
        expect(validateRegister(VALID_FORM)).toEqual({
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
        });
    });

    describe('player name', () => {
        test('asks for a name when the field is empty', () => {
            expect(validateRegister({ ...VALID_FORM, username: '' }).username).toBe('Enter a player name.');
            expect(validateRegister({ ...VALID_FORM, username: '   ' }).username).toBe('Enter a player name.');
        });

        test('refuses spaces inside the name', () => {
            expect(validateRegister({ ...VALID_FORM, username: 'Mutton Mo' }).username).toBe(
                "Player name can't contain spaces."
            );
        });

        test('refuses symbols other than _', () => {
            expect(validateRegister({ ...VALID_FORM, username: 'Mutton-Mo' }).username).toBe(
                'Use only letters, numbers or _.'
            );
        });

        test('refuses a name shorter than 3 characters', () => {
            expect(validateRegister({ ...VALID_FORM, username: 'Mo' }).username).toBe('Use 3–16 characters.');
        });

        test('refuses a name longer than 16 characters', () => {
            expect(validateRegister({ ...VALID_FORM, username: 'Woolverine_123456' }).username).toBe(
                'Use 3–16 characters.'
            );
        });

        test('accepts letters, numbers and _ and ignores spaces around the name', () => {
            expect(validateRegister({ ...VALID_FORM, username: '  Mutton_Mo2  ' }).username).toBe('');
        });
    });

    test('shows the email error', () => {
        expect(validateRegister({ ...VALID_FORM, email: 'bramble@farm' }).email).toBe(
            'Enter a valid email address.'
        );
    });

    describe('password', () => {
        test('refuses spaces in the password', () => {
            const form = { ...VALID_FORM, password: 'woolly 123', confirmPassword: 'woolly 123' };

            expect(validateRegister(form).password).toBe("Password can't contain spaces.");
        });

        test('refuses a password shorter than 8 characters', () => {
            const form = { ...VALID_FORM, password: 'woolly1', confirmPassword: 'woolly1' };

            expect(validateRegister(form).password).toBe('Use at least 8 characters.');
        });

        test('refuses a confirm password that does not match', () => {
            expect(validateRegister({ ...VALID_FORM, confirmPassword: 'woolly124' }).confirmPassword).toBe(
                "Passwords don't match."
            );
        });
    });
});
