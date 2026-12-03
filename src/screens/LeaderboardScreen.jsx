import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import EmptyState from '../components/common/EmptyState';
import LeaderboardBackground from '../components/leaderboard/LeaderboardBackground';
import LeaderboardRow from '../components/leaderboard/LeaderboardRow';
import LoadError from '../components/common/LoadError';
import LoadingMessage from '../components/common/LoadingMessage';
import OfflineIndicator from '../components/common/OfflineIndicator';
import PodiumPlace from '../components/leaderboard/PodiumPlace';
import ScreenPanel from '../components/common/ScreenPanel';
import SegmentTab from '../components/common/SegmentTab';

import useProfileContext from '../contexts/profile-context/useProfileContext';

import { EMPTY_STATS } from '../services';

import useLeaderboardData from '../hooks/useLeaderboardData';
import useTryAgain from '../hooks/useTryAgain';

import formatTime from '../utils/formatTime';
import getSortedPlayers from '../utils/getSortedPlayers';

import { colors, fonts } from '../styles/theme';

export default function LeaderboardScreen() {
    const { profile } = useProfileContext();
    const { players, isLoading, error, reloadData } = useLeaderboardData();
    const [sortBy, setSortBy] = useState('time');

    const { isRetrying, handlePressTryAgain } = useTryAgain(reloadData);
    const isErrorShown = error !== null || isRetrying;
    const isFirstLoad = isLoading && players.length === 0 && !isRetrying;
    const isListShown = !isFirstLoad && !isErrorShown;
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
                <View style={styles.headerRight}>
                    <OfflineIndicator />
                    <Text style={styles.levelChip}>Meadow Farm</Text>
                </View>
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
                {isListShown && second && <PodiumPlace player={second} place={2} value={getValue(second)} />}
                {isListShown && first && <PodiumPlace player={first} place={1} value={getValue(first)} />}
                {isListShown && third && <PodiumPlace player={third} place={3} value={getValue(third)} />}
            </View>
            <ScreenPanel>
                {isFirstLoad && <LoadingMessage text='Counting the wins…' style={styles.loading} />}
                {isErrorShown && (
                    <LoadError
                        wool={profile.wool}
                        bandana={profile.bandana}
                        title="Couldn't load the leaderboard"
                        text="The farm's signal got tangled in a fence. Check your connection."
                        isLoading={isRetrying}
                        onPressTryAgain={handlePressTryAgain}
                    />
                )}
                {isListShown && (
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
                        ListEmptyComponent={
                            players.length === 0 && (
                                <EmptyState
                                    title='No games yet'
                                    text='Finish a game and the best players show up here.'
                                />
                            )
                        }
                    />
                )}
                {isListShown && !isRanked && (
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
        zIndex: 1,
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
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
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
    loading: {
        marginTop: 12,
    },
    list: {
        flexGrow: 1,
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
