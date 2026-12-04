import { fireEvent, render, screen } from '@testing-library/react-native';

import GameButton from './GameButton';

jest.mock('../Spinner', () => () => null);

describe('GameButton', () => {
    test('calls onPress when it gets pressed', async () => {
        const handlePress = jest.fn();
        await render(<GameButton title='Join room' onPress={handlePress} />);

        await fireEvent.press(screen.getByRole('button', { name: 'Join room' }));

        expect(handlePress).toHaveBeenCalledTimes(1);
    });

    test('does not call onPress when it is disabled', async () => {
        const handlePress = jest.fn();
        await render(<GameButton title='Join room' isDisabled={true} onPress={handlePress} />);

        const button = screen.getByRole('button', { name: 'Join room' });
        await fireEvent.press(button);

        expect(button).toBeDisabled();
        expect(handlePress).not.toHaveBeenCalled();
    });

    test('shows the loading title and does not call onPress while loading', async () => {
        const handlePress = jest.fn();
        await render(<GameButton title='Join room' loadingTitle='Joining…' isLoading={true} onPress={handlePress} />);

        const button = screen.getByRole('button', { name: 'Joining…' });
        await fireEvent.press(button);

        expect(button).toBeBusy();
        expect(screen.queryByText('Join room')).not.toBeOnTheScreen();
        expect(handlePress).not.toHaveBeenCalled();
    });
});
