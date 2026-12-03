import { Text, View } from 'react-native';

import useIsOffline from '../../hooks/useIsOffline';

export default function OfflineBanner() {
    const isOffline = useIsOffline();

    if (!isOffline) {
        return null;
    }

    return (
        <View accessibilityRole='alert'>
            <Text>You're offline</Text>
            <Text>You can look around. Changes need a connection.</Text>
        </View>
    );
}
