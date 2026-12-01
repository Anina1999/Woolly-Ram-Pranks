import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import BottomSheet from '../common/BottomSheet';
import FormError from '../common/FormError';
import IconButton from '../common/IconButton';
import LoadingMessage from '../common/LoadingMessage';
import SearchIcon from '../icons/SearchIcon';
import SearchResultRow from './SearchResultRow';

import { colors } from '../../styles/theme';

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

    return (
        <BottomSheet visible={visible} onClose={onClose}>
            <View>
                <Text>Add a friend</Text>
                <IconButton icon='x' size='small' accessibilityLabel='Close' onPress={onClose} />
            </View>
            <View>
                <Text>Search by username</Text>
                <View>
                    <SearchIcon size={20} color={colors.fieldIcon} />
                    <TextInput
                        placeholder='e.g. Clover'
                        placeholderTextColor={colors.placeholder}
                        accessibilityLabel='Search by username'
                        autoCapitalize='none'
                        autoCorrect={false}
                        returnKeyType='search'
                        value={searchText}
                        onChangeText={onChangeSearchText}
                        onSubmitEditing={onSearch}
                    />
                </View>
            </View>
            {isSearching && <LoadingMessage text='Looking for players…' />}
            {searchError !== '' && <FormError message={searchError} />}
            {isNothingFound && <Text>No players match "{searchedText}".</Text>}
            {addError !== '' && <FormError message={addError} />}
            {results.length > 0 && (
                <ScrollView style={styles.results} keyboardShouldPersistTaps='handled'>
                    {results.map((player) => (
                        <SearchResultRow
                            key={player.id}
                            player={player}
                            isAdding={player.id === addingId}
                            onAdd={() => onAdd(player.id)}
                        />
                    ))}
                </ScrollView>
            )}
        </BottomSheet>
    );
}

const styles = StyleSheet.create({
    results: {
        maxHeight: 300,
    },
});
