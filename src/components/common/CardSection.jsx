import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '../../styles/theme';

export default function CardSection({ title, variant, children }) {
    const isRequests = variant === 'requests';

    return (
        <View style={styles.section}>
            <Text style={[styles.title, isRequests && styles.titleRequests]}>{title}</Text>
            <View style={[styles.card, isRequests && styles.cardRequests]}>
                {children}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    section: {
        gap: 8,
    },
    title: {
        marginHorizontal: 4,
        fontFamily: fonts.extraBold,
        fontSize: 13,
        letterSpacing: 0.8,
        color: colors.muted,
    },
    titleRequests: {
        color: colors.requestsTitle,
    },
    card: {
        borderRadius: 18,
        borderWidth: 2,
        borderColor: colors.settingsBorder,
        backgroundColor: colors.card,
    },
    cardRequests: {
        borderColor: colors.requestCardBorder,
        backgroundColor: colors.requestCard,
    },
});
