import { Text, View } from 'react-native';

import Spinner from '../components/common/Spinner';

export default function LoadingScreen() {
    return (
        <View>
            <Spinner />
            <Text>Loading…</Text>
        </View>
    );
}
