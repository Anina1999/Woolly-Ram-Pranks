import { Fragment, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AddFriendIcon from '../components/icons/AddFriendIcon';
import AddFriendSheet from '../components/friends/AddFriendSheet';
import BackHeader from '../components/common/BackHeader';
import CardSection from '../components/common/CardSection';
import EmptyState from '../components/common/EmptyState';
import FormError from '../components/common/FormError';
import FriendMenuSheet from '../components/friends/FriendMenuSheet';
import FriendRow from '../components/friends/FriendRow';
import IconButton from '../components/common/IconButton';
import LoadError from '../components/common/LoadError';
import LoadingMessage from '../components/common/LoadingMessage';
import OfflineIndicator from '../components/common/OfflineIndicator';
import RequestRow from '../components/friends/RequestRow';
import SceneBackground from '../components/common/SceneBackground';
import ScreenPanel from '../components/common/ScreenPanel';

import useFriendsContext from '../contexts/friends-context/useFriendsContext';
import useProfileContext from '../contexts/profile-context/useProfileContext';
import useRoomsContext from '../contexts/rooms-context/useRoomsContext';

import useFriendSearch from '../hooks/useFriendSearch';
import useIsOffline from '../hooks/useIsOffline';
import useTryAgain from '../hooks/useTryAgain';

import getAnswerRequestErrorText from '../utils/getAnswerRequestErrorText';
import getFriendRequestErrorText from '../utils/getFriendRequestErrorText';
import getFriendRoom from '../utils/getFriendRoom';
import getFriendshipLabel from '../utils/getFriendshipLabel';

import { colors, fonts } from '../styles/theme';

export default function FriendsScreen({ navigation }) {
    const { profile } = useProfileContext();
    const {
        friends,
        friendIds,
        requests,
        sentRequests,
        isLoading,
        error,
        reloadFriends,
        addFriend,
        acceptRequest,
        removeFriendship,
    } = useFriendsContext();
    const { rooms, players, isLoading: isRoomsLoading, reloadData } = useRoomsContext();
    const {
        searchText,
        setSearchText,
        searchedText,
        results,
        isSearching,
        searchError,
        handleSearch,
        resetSearch,
    } = useFriendSearch(profile.id, friendIds);
    const [isAddVisible, setIsAddVisible] = useState(false);
    const [addingId, setAddingId] = useState(null);
    const [addError, setAddError] = useState('');
    const [requestAction, setRequestAction] = useState(null);
    const [requestError, setRequestError] = useState('');
    const [menuFriendship, setMenuFriendship] = useState(null);
    const [isMenuVisible, setIsMenuVisible] = useState(false);
    const [isRemoving, setIsRemoving] = useState(false);
    const [removeError, setRemoveError] = useState('');

    const isOffline = useIsOffline();
    const addFriendIconColor = isOffline ? colors.disabledButtonText : colors.textOnPrimary;
    const { isRetrying, handlePressTryAgain } = useTryAgain(reloadFriends);
    const isErrorShown = error !== null || isRetrying;
    const isFirstLoad = isLoading && friends.length === 0 && requests.length === 0 && !isRetrying;
    const isListShown = !isFirstLoad && !isErrorShown;

    const isAnswering = (friendshipId, type) => (
        requestAction !== null && requestAction.friendshipId === friendshipId && requestAction.type === type
    );

    const shownResults = results.map((player) => ({
        ...player,
        label: getFriendshipLabel(player.id, friendIds, requests, sentRequests),
    }));

    const handlePressBack = () => {
        navigation.goBack();
    };

    const handleRefresh = () => {
        setRequestError('');
        reloadFriends();
        reloadData();
    };

    const handlePressAdd = () => {
        setIsAddVisible(true);
    };

    const handleCloseAdd = () => {
        setIsAddVisible(false);
        setAddError('');
        resetSearch();
    };

    const handleChangeSearchText = (text) => {
        setSearchText(text);
        setAddError('');
    };

    const handleAddFriend = async (profileId) => {
        if (addingId !== null) {
            return;
        }

        setAddingId(profileId);
        setAddError('');

        try {
            await addFriend(profileId);
        } catch (addFriendError) {
            setAddError(getFriendRequestErrorText(addFriendError));

            if (addFriendError.code) {
                await reloadFriends();
            }
        } finally {
            setAddingId(null);
        }
    };

    const answerRequest = async (friendshipId, type) => {
        if (requestAction !== null) {
            return;
        }

        setRequestAction({ friendshipId, type });
        setRequestError('');

        try {
            if (type === 'accept') {
                await acceptRequest(friendshipId);
            } else {
                await removeFriendship(friendshipId);
            }
        } catch (answerError) {
            setRequestError(getAnswerRequestErrorText(answerError));

            if (answerError.code) {
                await reloadFriends();
            }
        } finally {
            setRequestAction(null);
        }
    };

    const handleAcceptRequest = (friendshipId) => {
        answerRequest(friendshipId, 'accept');
    };

    const handleDeclineRequest = (friendshipId) => {
        answerRequest(friendshipId, 'decline');
    };

    const handlePressMore = (friendship) => {
        setMenuFriendship(friendship);
        setIsMenuVisible(true);
        setRemoveError('');
    };

    const handleCloseMenu = () => {
        if (isRemoving) {
            return;
        }

        setIsMenuVisible(false);
    };

    const handleRemoveFriend = async () => {
        if (isRemoving) {
            return;
        }

        setIsRemoving(true);
        setRemoveError('');

        try {
            await removeFriendship(menuFriendship.id);
            setIsMenuVisible(false);
        } catch {
            setRemoveError("Couldn't remove your friend. Check your connection and try again.");
        } finally {
            setIsRemoving(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <SceneBackground />
            <BackHeader onBack={handlePressBack}>
                <Text style={styles.title}>Friends</Text>
                <OfflineIndicator />
                <IconButton
                    variant='primary'
                    isDisabled={isOffline}
                    accessibilityLabel='Add friend'
                    onPress={handlePressAdd}
                >
                    <AddFriendIcon color={addFriendIconColor} />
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
                        refreshControl={<RefreshControl refreshing={isLoading || isRoomsLoading} onRefresh={handleRefresh} />}
                    >
                        {requestError !== '' && <FormError message={requestError} />}
                        {requests.length > 0 && (
                            <CardSection title={`REQUESTS · ${requests.length}`} variant='requests'>
                                {requests.map((request, index) => (
                                    <Fragment key={request.id}>
                                        {index > 0 && <View style={[styles.divider, styles.requestDivider]} />}
                                        <RequestRow
                                            friend={request.friend}
                                            isAccepting={isAnswering(request.id, 'accept')}
                                            isDeclining={isAnswering(request.id, 'decline')}
                                            isDisabled={isOffline || requestAction !== null}
                                            onAccept={() => handleAcceptRequest(request.id)}
                                            onDecline={() => handleDeclineRequest(request.id)}
                                        />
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
                                            onPressMore={() => handlePressMore(friendship)}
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
            <AddFriendSheet
                visible={isAddVisible}
                searchText={searchText}
                searchedText={searchedText}
                results={shownResults}
                isSearching={isSearching}
                searchError={searchError}
                addingId={addingId}
                addError={addError}
                onChangeSearchText={handleChangeSearchText}
                onSearch={handleSearch}
                onAdd={handleAddFriend}
                onClose={handleCloseAdd}
            />
            <FriendMenuSheet
                visible={isMenuVisible}
                friendship={menuFriendship}
                room={menuFriendship && getFriendRoom(menuFriendship.friend.id, rooms, players)}
                isRemoving={isRemoving}
                removeError={removeError}
                onRemove={handleRemoveFriend}
                onClose={handleCloseMenu}
            />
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
