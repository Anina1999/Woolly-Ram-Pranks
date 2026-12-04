import { StyleSheet, Text, View } from 'react-native';

import CheckIcon from '../icons/CheckIcon';
import GameButton from '../common/GameButton/GameButton';
import PlusIcon from '../icons/PlusIcon';
import RamAvatar from '../characters/RamAvatar';

import { colors, fonts } from '../../styles/theme';

export default function SearchResultRow({ player, isAdding, onAdd }) {
    const isIncoming = player.label === 'Wants to be friends';

    return (
        <View style={styles.row}>
            <RamAvatar wool={player.wool} bandana={player.bandana} size={40} style={styles.avatar} />
            <Text style={styles.name} numberOfLines={1}>{player.name}</Text>
            {player.label === '' ? (
                <GameButton
                    title='Add'
                    size='small'
                    isLoading={isAdding}
                    loadingTitle='Adding…'
                    onPress={onAdd}
                >
                    <PlusIcon size={14} strokeWidth={3.5} />
                </GameButton>
            ) : (
                <View style={styles.label}>
                    {!isIncoming && <CheckIcon color={colors.sentLabel} />}
                    <Text style={[styles.labelText, isIncoming && styles.labelTextIncoming]}>{player.label}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        minHeight: 60,
        paddingHorizontal: 12,
    },
    avatar: {
        borderWidth: 3,
        borderColor: colors.avatarRing,
    },
    name: {
        flex: 1,
        fontFamily: fonts.extraBold,
        fontSize: 16,
        color: colors.text,
    },
    label: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        height: 44,
        paddingHorizontal: 6,
    },
    labelText: {
        fontFamily: fonts.extraBold,
        fontSize: 14,
        color: colors.sentLabel,
    },
    labelTextIncoming: {
        color: colors.muted,
    },
});
