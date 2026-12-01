import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import LeaderboardBackground from '../components/leaderboard/LeaderboardBackground';
import LeaderboardRow from '../components/leaderboard/LeaderboardRow';
import PodiumPlace from '../components/leaderboard/PodiumPlace';
import ScreenPanel from '../components/common/ScreenPanel';
import SegmentTab from '../components/common/SegmentTab';

import useProfileContext from '../contexts/profile-context/useProfileContext';

import { EMPTY_STATS } from '../services';

import useLeaderboardData from '../hooks/useLeaderboardData';

import formatTime from '../utils/formatTime';
import getSortedPlayers from '../utils/getSortedPlayers';

import { colors, fonts } from '../styles/theme';

export default function LeaderboardScreen() {
    const { profile } = useProfileContext();
    const { players, isLoading, reloadData } = useLeaderboardData();
    const [sortBy, setSortBy] = useState('time');

    const isWins = sortBy === 'wins';
    const sortedPlayers = getSortedPlayers(players, sortBy);
    const [first, second, third] = sortedPlayers;
    const otherPlayers = sortedPlayers.slice(3);

    const isRanked = sortedPlayers.some((player) => player.id === profile.id);
    const me = { ...profile, ...EMPTY_STATS };

    const getValue = (player) => (isWins ? `${player.wins} wins` : formatTime(player.bestTimeSeconds));
    const getDetail = (player) => (isWins ? `Best ${formatTime(player.bestTimeSeconds)}` : `${player.wins} wins`);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <LeaderboardBackground />
            <View style={styles.header}>
                <Text style={styles.title}>Leaderboard</Text>
                <Text style={styles.levelChip}>Meadow Farm</Text>
            </View>
            <View style={styles.tabs}>
                <SegmentTab
                    label='Best time'
                    variant='dark'
                    selected={!isWins}
                    onPress={() => setSortBy('time')}
                />
                <SegmentTab
                    label='Most wins'
                    variant='dark'
                    selected={isWins}
                    onPress={() => setSortBy('wins')}
                />
            </View>
            <View style={styles.podium}>
                {second && <PodiumPlace player={second} place={2} value={getValue(second)} />}
                {first && <PodiumPlace player={first} place={1} value={getValue(first)} />}
                {third && <PodiumPlace player={third} place={3} value={getValue(third)} />}
            </View>
            <ScreenPanel>
                <FlatList
                    data={otherPlayers}
                    keyExtractor={(player) => player.id}
                    contentContainerStyle={styles.list}
                    refreshing={isLoading}
                    onRefresh={reloadData}
                    renderItem={({ item, index }) => (
                        <LeaderboardRow
                            rank={index + 4}
                            player={item}
                            value={getValue(item)}
                            detail={getDetail(item)}
                            isMe={item.id === profile.id}
                        />
                    )}
                />
                {!isRanked && (
                    <LeaderboardRow
                        rank='—'
                        player={me}
                        value={getValue(me)}
                        detail={getDetail(me)}
                        isMe={true}
                        style={styles.myRow}
                    />
                )}
            </ScreenPanel>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.sky,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
        marginHorizontal: 16,
    },
    title: {
        fontFamily: fonts.display,
        fontSize: 32,
        lineHeight: 36,
        color: colors.textOnScene,
        textShadowColor: colors.text,
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 1,
    },
    levelChip: {
        overflow: 'hidden',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 999,
        fontFamily: fonts.extraBold,
        fontSize: 13,
        color: colors.textOnScene,
        backgroundColor: colors.levelChip,
    },
    tabs: {
        flexDirection: 'row',
        gap: 4,
        marginTop: 16,
        marginHorizontal: 16,
        padding: 4,
        borderRadius: 16,
        backgroundColor: colors.surfaceDark,
    },
    podium: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 210,
        marginTop: 22,
        marginHorizontal: 16,
    },
    list: {
        gap: 8,
        paddingTop: 12,
        paddingHorizontal: 10,
        paddingBottom: 12,
    },
    myRow: {
        marginHorizontal: 8,
        marginBottom: 10,
    },
});
