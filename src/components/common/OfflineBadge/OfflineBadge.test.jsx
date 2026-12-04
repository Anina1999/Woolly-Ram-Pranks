import { fireEvent, render, screen } from '@testing-library/react-native';

import OfflineBadge from './OfflineBadge';

jest.mock('@expo/vector-icons', () => ({ Feather: () => null }));

describe('OfflineBadge', () => {
    test('hides the tooltip at the start', async () => {
        await render(<OfflineBadge />);

        expect(screen.queryByText("You're offline")).not.toBeOnTheScreen();
    });

    test('shows the tooltip on a long press', async () => {
        await render(<OfflineBadge />);

        await fireEvent(screen.getByLabelText(/You're offline/), 'longPress');

        expect(screen.getByText("You're offline")).toBeOnTheScreen();
        expect(screen.getByText('You can look around. Changes need a connection.')).toBeOnTheScreen();
    });

    test('hides the tooltip when the finger is lifted', async () => {
        await render(<OfflineBadge />);
        const badge = screen.getByLabelText(/You're offline/);

        await fireEvent(badge, 'longPress');
        await fireEvent(badge, 'pressOut');

        expect(screen.queryByText("You're offline")).not.toBeOnTheScreen();
    });
});
