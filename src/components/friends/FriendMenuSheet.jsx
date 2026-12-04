import { Pressable, StyleSheet, Text, View } from 'react-native';

import BottomSheet from '../common/BottomSheet';
import FormError from '../common/FormError';
import GameButton from '../common/GameButton/GameButton';
import RamAvatar from '../characters/RamAvatar';
import RemoveFriendIcon from '../icons/RemoveFriendIcon';
import Spinner from '../common/Spinner';

import useIsOffline from '../../hooks/useIsOffline';

import getFriendRoomText from '../../utils/getFriendRoomText';

import { colors, fonts } from '../../styles/theme';

export default function FriendMenuSheet({ visible, friendship, room, isRemoving, removeError, onRemove, onClose }) {
    const isOffline = useIsOffline();

    return (
        <BottomSheet visible={visible} onClose={onClose}>
            {friendship && (
                <>
                    <View style={styles.header}>
                        <RamAvatar
                            wool={friendship.friend.wool}
                            bandana={friendship.friend.bandana}
                            size={52}
                            style={styles.avatar}
                        />
                        <View style={styles.texts}>
                            <Text style={styles.name} numberOfLines={1}>{friendship.friend.name}</Text>
                            <Text style={styles.subtitle}>{getFriendRoomText(room)}</Text>
                        </View>
                    </View>
                    <View style={styles.card}>
                        <Pressable
                            style={({ pressed }) => [
                                styles.option,
                                pressed && styles.optionPressed,
                                isOffline && styles.optionDisabled,
                            ]}
                            accessibilityRole='button'
                            accessibilityState={{ disabled: isRemoving || isOffline, busy: isRemoving }}
                            disabled={isRemoving || isOffline}
                            onPress={onRemove}
                        >
                            {isRemoving ? (
                                <Spinner
                                    size={22}
                                    color={colors.removeFriend}
                                    trackColor={colors.spinnerTrackOnDangerSecondary}
                                />
                            ) : (
                                <RemoveFriendIcon />
                            )}
                            <Text style={styles.optionText}>{isRemoving ? 'Removing…' : 'Remove friend'}</Text>
                        </Pressable>
                    </View>
                    {removeError !== '' && <FormError message={removeError} />}
                    <GameButton title='Cancel' variant='secondary' isDisabled={isRemoving} onPress={onClose} />
                </>
            )}
        </BottomSheet>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatar: {
        borderWidth: 3,
        borderColor: colors.avatarRing,
    },
    texts: {
        flex: 1,
        gap: 1,
    },
    name: {
        fontFamily: fonts.display,
        fontSize: 24,
        lineHeight: 28,
        color: colors.text,
    },
    subtitle: {
        fontFamily: fonts.regular,
        fontSize: 13,
        color: colors.muted,
    },
    card: {
        overflow: 'hidden',
        borderRadius: 18,
        borderWidth: 2,
        borderColor: colors.cardBorder,
        backgroundColor: colors.card,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        minHeight: 56,
        paddingHorizontal: 14,
    },
    optionDisabled: {
        opacity: 0.5,
    },
    optionPressed: {
        backgroundColor: colors.surfacePressed,
    },
    optionText: {
        fontFamily: fonts.extraBold,
        fontSize: 16,
        color: colors.removeFriend,
    },
});
