import { StyleSheet, Text, View } from 'react-native';

import GameButton from '../common/GameButton';
import IconButton from '../common/IconButton';
import RamAvatar from '../characters/RamAvatar';

import { colors, fonts } from '../../styles/theme';

export default function RequestRow({ friend }) {
    return (
        <View style={styles.row}>
            <RamAvatar wool={friend.wool} bandana={friend.bandana} size={44} style={styles.avatar} />
            <View style={styles.texts}>
                <Text style={styles.name} numberOfLines={1}>{friend.name}</Text>
                <Text style={styles.subtitle}>Wants to be friends</Text>
            </View>
            <IconButton icon='x' size='small' variant='light' accessibilityLabel={`Decline ${friend.name}`} />
            <GameButton title='Accept' size='small' />
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 64,
        paddingHorizontal: 12,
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
});
