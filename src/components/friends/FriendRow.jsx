import { Pressable, StyleSheet, Text, View } from 'react-native';

import MoreIcon from '../icons/MoreIcon';
import RamAvatar from '../characters/RamAvatar';

import getFriendRoomText from '../../utils/getFriendRoomText';

import { colors, fonts } from '../../styles/theme';

export default function FriendRow({ friend, room, onPressMore }) {
    const isInRoom = room !== null;

    return (
        <View style={styles.row}>
            <RamAvatar wool={friend.wool} bandana={friend.bandana} size={44} style={styles.avatar} />
            <View style={styles.texts}>
                <Text style={styles.name} numberOfLines={1}>{friend.name}</Text>
                <Text style={[styles.subtitle, isInRoom && styles.subtitleInRoom]}>{getFriendRoomText(room)}</Text>
            </View>
            <Pressable
                style={styles.moreButton}
                accessibilityRole='button'
                accessibilityLabel={`More options for ${friend.name}`}
                onPress={onPressMore}
            >
                <MoreIcon />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 64,
        paddingLeft: 12,
        paddingRight: 6,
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
        fontFamily: fonts.extraBold,
        fontSize: 16,
        color: colors.text,
    },
    subtitle: {
        fontFamily: fonts.regular,
        fontSize: 13,
        color: colors.muted,
    },
    subtitleInRoom: {
        fontFamily: fonts.bold,
        color: colors.friendInRoomText,
    },
    moreButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 44,
        height: 44,
        borderRadius: 22,
    },
});
