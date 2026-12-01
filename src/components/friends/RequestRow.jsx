import { Text, View } from 'react-native';

import GameButton from '../common/GameButton';
import IconButton from '../common/IconButton';
import RamAvatar from '../characters/RamAvatar';

export default function RequestRow({ friend }) {
    return (
        <View>
            <RamAvatar wool={friend.wool} bandana={friend.bandana} size={44} />
            <View>
                <Text>{friend.name}</Text>
                <Text>Wants to be friends</Text>
            </View>
            <IconButton icon='x' size='small' accessibilityLabel={`Decline ${friend.name}`} />
            <GameButton title='Accept' />
        </View>
    );
}
