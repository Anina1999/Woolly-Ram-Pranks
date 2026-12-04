import { StyleSheet, Text, View } from 'react-native';

import GameButton from './GameButton/GameButton';
import Ram from '../characters/Ram';
import RefreshIcon from '../icons/RefreshIcon';

import { colors, fonts } from '../../styles/theme';

export default function LoadError({ wool, bandana, title, text, isLoading, onPressTryAgain }) {
    return (
        <View style={styles.container}>
            <Ram wool={wool} bandana={bandana} pose='dizzy' size={150} />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.text}>{text}</Text>
            <GameButton
                title='Try again'
                isLoading={isLoading}
                loadingTitle='Trying…'
                style={styles.tryAgain}
                onPress={onPressTryAgain}
            >
                <RefreshIcon />
            </GameButton>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 28,
        paddingBottom: 20,
    },
    title: {
        textAlign: 'center',
        fontFamily: fonts.display,
        fontSize: 26,
        lineHeight: 30,
        color: colors.errorTitle,
    },
    text: {
        textAlign: 'center',
        fontFamily: fonts.regular,
        fontSize: 15,
        lineHeight: 22,
        color: colors.muted,
    },
    tryAgain: {
        width: 200,
        marginTop: 6,
    },
});
