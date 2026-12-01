import { StyleSheet, Text, View } from 'react-native';

import Spinner from './Spinner';

import { colors, fonts } from '../../styles/theme';

export default function LoadingMessage({ text, style }) {
    return (
        <View style={[styles.message, style]}>
            <Spinner />
            <Text style={styles.text}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    message: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        padding: 6,
    },
    text: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.muted,
    },
});
