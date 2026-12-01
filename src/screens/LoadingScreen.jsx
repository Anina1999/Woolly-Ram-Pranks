import { StyleSheet, Text, View } from 'react-native';

import SceneBackground from '../components/common/SceneBackground';
import Spinner from '../components/common/Spinner';

import { colors, fonts } from '../styles/theme';

export default function LoadingScreen() {
    return (
        <View style={styles.container}>
            <SceneBackground />
            <Spinner size={40} />
            <Text style={styles.text}>Loading…</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        backgroundColor: colors.sky,
    },
    text: {
        fontFamily: fonts.display,
        fontSize: 24,
        lineHeight: 28,
        color: colors.textOnScene,
        textShadowColor: colors.text,
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 1,
    },
});
