import { Pressable, StyleSheet, Text, View } from 'react-native';

import Spinner from '../Spinner';

import { colors, fonts } from '../../../styles/theme';

export default function GameButton({
    title,
    onPress,
    size,
    variant,
    isDisabled,
    isLoading,
    loadingTitle,
    style,
    children,
}) {
    const isLarge = size === 'large';
    const isSmall = size === 'small';
    const isSecondary = variant === 'secondary';
    const isDanger = variant === 'danger';
    const isDangerSecondary = variant === 'dangerSecondary';
    const isAccent = variant === 'accent';

    let spinnerColor = colors.textOnPrimary;
    let spinnerTrackColor = colors.spinnerTrackOnPrimary;
    if (isSecondary) {
        spinnerColor = colors.actionText;
        spinnerTrackColor = colors.spinnerTrackOnSecondary;
    }
    if (isAccent) {
        spinnerColor = colors.textOnAccent;
        spinnerTrackColor = colors.spinnerTrackOnAccent;
    }
    if (isDangerSecondary) {
        spinnerColor = colors.dangerSecondaryText;
        spinnerTrackColor = colors.spinnerTrackOnDangerSecondary;
    }

    return (
        <Pressable
            style={({ pressed }) => [
                styles.button,
                isSmall && styles.buttonSmall,
                isSecondary && styles.buttonSecondary,
                isDanger && styles.buttonDanger,
                isDangerSecondary && styles.buttonDangerSecondary,
                isAccent && styles.buttonAccent,
                isDisabled && styles.buttonDisabled,
                pressed && styles.buttonPressed,
                pressed && isSmall && styles.buttonSmallPressed,
                style,
            ]}
            disabled={isDisabled || isLoading}
            accessibilityRole='button'
            accessibilityState={{ disabled: isDisabled || isLoading, busy: isLoading }}
            onPress={onPress}
        >
            <View
                style={[
                    styles.face,
                    isLarge && styles.faceLarge,
                    isSmall && styles.faceSmall,
                    isSecondary && styles.faceSecondary,
                    isDanger && styles.faceDanger,
                    isDangerSecondary && styles.faceDangerSecondary,
                    isAccent && styles.faceAccent,
                    isDisabled && styles.faceDisabled,
                ]}
            >
                {!isSecondary && !isDangerSecondary && !isDisabled && !isLoading && (
                    <View style={[styles.shine, isLarge && styles.shineLarge, isAccent && styles.shineAccent]} />
                )}
                {isLoading ? <Spinner size={22} color={spinnerColor} trackColor={spinnerTrackColor} /> : children}
                <Text
                    style={[
                        styles.title,
                        isLarge && styles.titleLarge,
                        isSmall && styles.titleSmall,
                        isSecondary && styles.titleSecondary,
                        isDangerSecondary && styles.titleDangerSecondary,
                        isAccent && styles.titleAccent,
                        isDisabled && styles.titleDisabled,
                    ]}
                >
                    {isLoading ? loadingTitle : title}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingBottom: 4,
        borderRadius: 16,
        backgroundColor: colors.primaryEdge,
    },
    buttonSmall: {
        paddingBottom: 3,
        borderRadius: 12,
    },
    buttonSecondary: {
        backgroundColor: colors.frame,
    },
    buttonDanger: {
        backgroundColor: colors.dangerButtonEdge,
    },
    buttonDangerSecondary: {
        backgroundColor: colors.dangerSecondaryEdge,
    },
    buttonAccent: {
        backgroundColor: colors.accentButtonEdge,
    },
    buttonDisabled: {
        backgroundColor: colors.disabledButtonEdge,
    },
    buttonPressed: {
        marginTop: 4,
        paddingBottom: 0,
    },
    buttonSmallPressed: {
        marginTop: 3,
    },
    face: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        height: 52,
        overflow: 'hidden',
        borderRadius: 16,
        backgroundColor: colors.primary,
    },
    faceLarge: {
        gap: 10,
        height: 56,
    },
    faceSmall: {
        height: 41,
        paddingHorizontal: 12,
        borderRadius: 12,
    },
    faceSecondary: {
        borderWidth: 2,
        borderColor: colors.frame,
        backgroundColor: colors.surface,
    },
    faceDanger: {
        backgroundColor: colors.dangerButton,
    },
    faceDangerSecondary: {
        borderWidth: 2,
        borderColor: colors.dangerSecondaryEdge,
        backgroundColor: colors.surface,
    },
    faceAccent: {
        gap: 10,
        backgroundColor: colors.accentButton,
    },
    faceDisabled: {
        borderColor: colors.disabledButtonEdge,
        backgroundColor: colors.disabledButton,
    },
    shine: {
        position: 'absolute',
        top: 4,
        left: 8,
        right: 8,
        height: 18,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.18)',
    },
    shineLarge: {
        height: 20,
    },
    shineAccent: {
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
    },
    title: {
        fontFamily: fonts.display,
        fontSize: 20,
        color: colors.textOnPrimary,
        textShadowColor: 'rgba(0, 0, 0, 0.25)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 1,
    },
    titleLarge: {
        fontSize: 22,
    },
    titleSmall: {
        fontSize: 16,
        textShadowOffset: { width: 0, height: 1 },
    },
    titleSecondary: {
        color: colors.actionText,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 0,
    },
    titleDangerSecondary: {
        color: colors.dangerSecondaryText,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 0,
    },
    titleAccent: {
        color: colors.textOnAccent,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 0,
    },
    titleDisabled: {
        color: colors.disabledButtonText,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 0,
    },
});
