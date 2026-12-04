import { fireEvent, render, screen } from '@testing-library/react-native';

import LoginScreen from './LoginScreen';

const mockLogin = jest.fn();

jest.mock('../../contexts/auth-context/useAuthContext', () => () => ({ login: mockLogin }));

const navigation = { goBack: jest.fn(), replace: jest.fn() };

describe('LoginScreen', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('shows the errors and does not log in when the form is empty', async () => {
        await render(<LoginScreen navigation={navigation} />);

        await fireEvent.press(screen.getByRole('button', { name: 'Log in' }));

        expect(screen.getByText('Enter your email address.')).toBeOnTheScreen();
        expect(screen.getByText('Password must be at least 8 characters.')).toBeOnTheScreen();
        expect(mockLogin).not.toHaveBeenCalled();
    });

    test('logs in with the trimmed email when the form is valid', async () => {
        await render(<LoginScreen navigation={navigation} />);

        await fireEvent.changeText(screen.getByPlaceholderText('you@example.com'), ' bramble@farm.com ');
        await fireEvent.changeText(screen.getByPlaceholderText('Your password'), 'sheep1234');
        await fireEvent.press(screen.getByRole('button', { name: 'Log in' }));

        expect(mockLogin).toHaveBeenCalledWith('bramble@farm.com', 'sheep1234');
    });

    test('shows a text when the email or password is wrong', async () => {
        mockLogin.mockRejectedValueOnce({ code: 'invalid_credentials' });
        await render(<LoginScreen navigation={navigation} />);

        await fireEvent.changeText(screen.getByPlaceholderText('you@example.com'), 'bramble@farm.com');
        await fireEvent.changeText(screen.getByPlaceholderText('Your password'), 'wrongpass1');
        await fireEvent.press(screen.getByRole('button', { name: 'Log in' }));

        expect(await screen.findByText('Wrong email or password.')).toBeOnTheScreen();
    });

    test('opens Register when the link is pressed', async () => {
        await render(<LoginScreen navigation={navigation} />);

        await fireEvent.press(screen.getByRole('link', { name: 'Register' }));

        expect(navigation.replace).toHaveBeenCalledWith('Register');
    });
});
