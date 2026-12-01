import { Text, View } from 'react-native';

import IconButton from '../common/IconButton';
import RamAvatar from '../characters/RamAvatar';

export default function FriendRow({ friend, roomText }) {
    return (
        <View>
            <RamAvatar wool={friend.wool} bandana={friend.bandana} size={44} />
            <View>
                <Text>{friend.name}</Text>
                <Text>{roomText}</Text>
            </View>
            <IconButton icon='more-vertical' size='small' accessibilityLabel={`More options for ${friend.name}`} />
        </View>
    );
}
