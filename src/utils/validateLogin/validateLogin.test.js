import validateLogin from './validateLogin';

const VALID_FORM = {
    email: 'bramble@farm.com',
    password: 'woolly123',
};

describe('validateLogin', () => {
    test('returns no errors for a valid form', () => {
        expect(validateLogin(VALID_FORM)).toEqual({ email: '', password: '' });
    });

    test('shows the email error', () => {
        expect(validateLogin({ ...VALID_FORM, email: '' }).email).toBe('Enter your email address.');
    });

    test('refuses spaces in the password', () => {
        expect(validateLogin({ ...VALID_FORM, password: 'woolly 123' }).password).toBe(
            "Password can't contain spaces."
        );
    });

    test('refuses a password shorter than 8 characters', () => {
        expect(validateLogin({ ...VALID_FORM, password: 'woolly1' }).password).toBe(
            'Password must be at least 8 characters.'
        );
    });

    test('accepts a password with exactly 8 characters', () => {
        expect(validateLogin({ ...VALID_FORM, password: 'woolly12' }).password).toBe('');
    });
});
