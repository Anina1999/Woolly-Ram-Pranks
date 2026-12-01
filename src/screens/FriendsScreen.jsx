import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AddFriendIcon from '../components/icons/AddFriendIcon';
import BackHeader from '../components/common/BackHeader';
import EmptyState from '../components/common/EmptyState';
import FriendRow from '../components/friends/FriendRow';
import IconButton from '../components/common/IconButton';
import LoadError from '../components/common/LoadError';
import LoadingMessage from '../components/common/LoadingMessage';
import RequestRow from '../components/friends/RequestRow';

import useFriendsContext from '../contexts/friends-context/useFriendsContext';
import useProfileContext from '../contexts/profile-context/useProfileContext';
import useRoomsContext from '../contexts/rooms-context/useRoomsContext';

import useTryAgain from '../hooks/useTryAgain';

import getFriendRoomText from '../utils/getFriendRoomText';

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
            <BackHeader onBack={handlePressBack}>
                <Text>Friends</Text>
                <IconButton variant='primary' accessibilityLabel='Add friend'>
                    <AddFriendIcon />
                </IconButton>
            </BackHeader>
            {isFirstLoad && <LoadingMessage text='Rounding up your friends…' />}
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
                        <View>
                            <Text>REQUESTS · {requests.length}</Text>
                            {requests.map((request) => (
                                <RequestRow key={request.id} friend={request.friend} />
                            ))}
                        </View>
                    )}
                    {friends.length > 0 ? (
                        <View>
                            <Text>FRIENDS · {friends.length}</Text>
                            {friends.map((friendship) => (
                                <FriendRow
                                    key={friendship.id}
                                    friend={friendship.friend}
                                    roomText={getFriendRoomText(friendship.friend.id, rooms, players)}
                                />
                            ))}
                        </View>
                    ) : (
                        <EmptyState title='No friends yet' text='Tap + to add a friend.' />
                    )}
                </ScrollView>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
    },
});
