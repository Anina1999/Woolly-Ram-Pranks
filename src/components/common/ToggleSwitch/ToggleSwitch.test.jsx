import { fireEvent, render, screen } from '@testing-library/react-native';

import ToggleSwitch from './ToggleSwitch';

describe('ToggleSwitch', () => {
    test('shows that it is on', async () => {
        await render(<ToggleSwitch value={true} accessibilityLabel='Vibration' onValueChange={jest.fn()} />);

        expect(screen.getByRole('switch', { name: 'Vibration' })).toBeChecked();
    });

    test('asks to turn on when it is off and gets pressed', async () => {
        const handleValueChange = jest.fn();
        await render(<ToggleSwitch value={false} accessibilityLabel='Vibration' onValueChange={handleValueChange} />);

        await fireEvent.press(screen.getByRole('switch', { name: 'Vibration' }));

        expect(handleValueChange).toHaveBeenCalledWith(true);
    });

    test('asks to turn off when it is on and gets pressed', async () => {
        const handleValueChange = jest.fn();
        await render(<ToggleSwitch value={true} accessibilityLabel='Vibration' onValueChange={handleValueChange} />);

        await fireEvent.press(screen.getByRole('switch', { name: 'Vibration' }));

        expect(handleValueChange).toHaveBeenCalledWith(false);
    });
});
