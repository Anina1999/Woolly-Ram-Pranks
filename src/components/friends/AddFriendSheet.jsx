import { Fragment } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import BottomSheet from '../common/BottomSheet';
import CardSection from '../common/CardSection';
import FormError from '../common/FormError';
import GameInput from '../common/GameInput';
import IconButton from '../common/IconButton';
import LoadingMessage from '../common/LoadingMessage';
import SearchIcon from '../icons/SearchIcon';
import SearchResultRow from './SearchResultRow';

import { colors, fonts } from '../../styles/theme';

export default function AddFriendSheet({
    visible,
    searchText,
    searchedText,
    results,
    isSearching,
    searchError,
    addingId,
    addError,
    onChangeSearchText,
    onSearch,
    onAdd,
    onClose,
}) {
    const isNothingFound = searchedText !== '' && results.length === 0 && !isSearching;
    const playerWord = results.length === 1 ? 'PLAYER' : 'PLAYERS';

    return (
        <BottomSheet visible={visible} onClose={onClose}>
            <View style={styles.header}>
                <Text style={styles.title}>Add a friend</Text>
                <IconButton icon='x' size='small' variant='light' accessibilityLabel='Close' onPress={onClose} />
            </View>
            <GameInput
                label='Search by username'
                icon={<SearchIcon size={20} color={colors.fieldIcon} />}
                placeholder='e.g. Clover'
                accessibilityLabel='Search by username'
                autoCapitalize='none'
                autoCorrect={false}
                returnKeyType='search'
                value={searchText}
                onChangeText={onChangeSearchText}
                onSubmitEditing={onSearch}
            />
            {isSearching && <LoadingMessage text='Looking for players…' />}
            {searchError !== '' && <FormError message={searchError} />}
            {isNothingFound && <Text style={styles.hint}>No players match "{searchedText}".</Text>}
            {addError !== '' && <FormError message={addError} />}
            {results.length > 0 && (
                <CardSection title={`${results.length} ${playerWord} FOUND`}>
                    <ScrollView style={styles.results} keyboardShouldPersistTaps='handled'>
                        {results.map((player, index) => (
                            <Fragment key={player.id}>
                                {index > 0 && <View style={styles.divider} />}
                                <SearchResultRow
                                    player={player}
                                    isAdding={player.id === addingId}
                                    onAdd={() => onAdd(player.id)}
                                />
                            </Fragment>
                        ))}
                    </ScrollView>
                </CardSection>
            )}
        </BottomSheet>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    title: {
        flex: 1,
        fontFamily: fonts.display,
        fontSize: 24,
        lineHeight: 28,
        color: colors.text,
    },
    hint: {
        textAlign: 'center',
        fontFamily: fonts.regular,
        fontSize: 14,
        lineHeight: 20,
        color: colors.muted,
    },
    results: {
        maxHeight: 300,
    },
    divider: {
        height: 2,
        marginHorizontal: 12,
        backgroundColor: colors.cardDivider,
    },
});
