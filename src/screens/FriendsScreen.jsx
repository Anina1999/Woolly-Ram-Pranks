import { Fragment } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AddFriendIcon from '../components/icons/AddFriendIcon';
import BackHeader from '../components/common/BackHeader';
import CardSection from '../components/common/CardSection';
import EmptyState from '../components/common/EmptyState';
import FriendRow from '../components/friends/FriendRow';
import IconButton from '../components/common/IconButton';
import LoadError from '../components/common/LoadError';
import LoadingMessage from '../components/common/LoadingMessage';
import RequestRow from '../components/friends/RequestRow';
import SceneBackground from '../components/common/SceneBackground';
import ScreenPanel from '../components/common/ScreenPanel';

import useFriendsContext from '../contexts/friends-context/useFriendsContext';
import useProfileContext from '../contexts/profile-context/useProfileContext';
import useRoomsContext from '../contexts/rooms-context/useRoomsContext';

import useTryAgain from '../hooks/useTryAgain';

import getFriendRoom from '../utils/getFriendRoom';

import { colors, fonts } from '../styles/theme';

export default function FriendsScreen({ navigation }) {
    const { profile } = useProfileContext();
    const { friends, requests, isLoading, error, reloadFriends } = useFriendsContext();
    const { rooms, players, reloadData } = useRoomsContext();

    const { isRetrying, handlePressTryAgain } = useTryAgain(reloadFriends);
    const isErrorShown = error !== null || isRetrying;
    const isFirstLoad = isLoading && friends.length === 0 && requests.length === 0 && !isRetrying;
    const isListShown = !isFirstLoad && !isErrorShown;

    const handlePressBack = () => {
        navigation.goBack();
    };

    const handleRefresh = () => {
        reloadFriends();
        reloadData();
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <SceneBackground />
            <BackHeader onBack={handlePressBack}>
                <Text style={styles.title}>Friends</Text>
                <IconButton variant='primary' accessibilityLabel='Add friend'>
                    <AddFriendIcon />
                </IconButton>
            </BackHeader>
            <ScreenPanel style={styles.panel}>
                {isFirstLoad && <LoadingMessage text='Rounding up your friends…' style={styles.loading} />}
                {isErrorShown && (
                    <LoadError
                        wool={profile.wool}
                        bandana={profile.bandana}
                        title="Couldn't load your friends"
                        text="The farm's signal got tangled in a fence. Check your connection."
                        isLoading={isRetrying}
                        onPressTryAgain={handlePressTryAgain}
                    />
                )}
                {isListShown && (
                    <ScrollView
                        contentContainerStyle={styles.content}
                        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />}
                    >
                        {requests.length > 0 && (
                            <CardSection title={`REQUESTS · ${requests.length}`} variant='requests'>
                                {requests.map((request, index) => (
                                    <Fragment key={request.id}>
                                        {index > 0 && <View style={[styles.divider, styles.requestDivider]} />}
                                        <RequestRow friend={request.friend} />
                                    </Fragment>
                                ))}
                            </CardSection>
                        )}
                        {friends.length > 0 ? (
                            <CardSection title={`FRIENDS · ${friends.length}`}>
                                {friends.map((friendship, index) => (
                                    <Fragment key={friendship.id}>
                                        {index > 0 && <View style={styles.divider} />}
                                        <FriendRow
                                            friend={friendship.friend}
                                            room={getFriendRoom(friendship.friend.id, rooms, players)}
                                        />
                                    </Fragment>
                                ))}
                            </CardSection>
                        ) : (
                            <EmptyState title='No friends yet' text='Tap the green button at the top to add one.' />
                        )}
                    </ScrollView>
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
    title: {
        flex: 1,
        fontFamily: fonts.display,
        fontSize: 32,
        lineHeight: 36,
        color: colors.textOnScene,
        textShadowColor: colors.text,
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 1,
    },
    panel: {
        marginTop: 18,
    },
    loading: {
        marginTop: 12,
    },
    content: {
        flexGrow: 1,
        gap: 14,
        paddingTop: 20,
        paddingHorizontal: 12,
        paddingBottom: 16,
    },
    divider: {
        height: 2,
        marginHorizontal: 12,
        backgroundColor: colors.cardDivider,
    },
    requestDivider: {
        backgroundColor: colors.requestDivider,
    },
});
