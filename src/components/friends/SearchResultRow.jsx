import { Text, View } from 'react-native';

import GameButton from '../common/GameButton';
import RamAvatar from '../characters/RamAvatar';

export default function SearchResultRow({ player, isAdding, onAdd }) {
    return (
        <View>
            <RamAvatar wool={player.wool} bandana={player.bandana} size={40} />
            <Text>{player.name}</Text>
            {player.label === '' ? (
                <GameButton
                    title='Add'
                    size='small'
                    isLoading={isAdding}
                    loadingTitle='Adding…'
                    onPress={onAdd}
                />
            ) : (
                <Text>{player.label}</Text>
            )}
        </View>
    );
}
