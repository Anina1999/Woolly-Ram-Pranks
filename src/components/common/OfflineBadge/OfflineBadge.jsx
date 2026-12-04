import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { colors, fonts } from '../../../styles/theme';

export default function OfflineBadge({ style }) {
    const [isTooltipVisible, setIsTooltipVisible] = useState(false);

    const handleLongPress = () => {
        setIsTooltipVisible(true);
    };

    const handlePressOut = () => {
        setIsTooltipVisible(false);
    };

    return (
        <View style={[styles.wrapper, style]}>
            <Pressable
                style={styles.badge}
                accessibilityLabel="You're offline. You can look around. Changes need a connection."
                hitSlop={4}
                onLongPress={handleLongPress}
                onPressOut={handlePressOut}
            >
                <Feather name='wifi-off' size={18} color={colors.offlineIcon} />
            </Pressable>
            {isTooltipVisible && (
                <View style={styles.tooltip} pointerEvents='none'>
                    <Text style={styles.title}>You're offline</Text>
                    <Text style={styles.text}>You can look around. Changes need a connection.</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        zIndex: 1,
    },
    badge: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 2,
        borderColor: colors.offlineBorder,
        backgroundColor: colors.offlineBar,
    },
    tooltip: {
        position: 'absolute',
        top: 44,
        right: 0,
        width: 220,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: colors.offlineBorder,
        backgroundColor: colors.offlineTooltip,
    },
    title: {
        fontFamily: fonts.extraBold,
        fontSize: 14,
        lineHeight: 18,
        color: colors.textOnScene,
    },
    text: {
        fontFamily: fonts.bold,
        fontSize: 12,
        lineHeight: 16,
        color: colors.textOnDark,
    },
});
