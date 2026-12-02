import { Pressable, Text, View } from 'react-native';

import BottomSheet from '../common/BottomSheet';
import FormError from '../common/FormError';
import GameButton from '../common/GameButton';
import RamAvatar from '../characters/RamAvatar';
import Spinner from '../common/Spinner';

import getFriendRoomText from '../../utils/getFriendRoomText';

export default function FriendMenuSheet({ friendship, room, isRemoving, removeError, onRemove, onClose }) {
    return (
        <BottomSheet visible={friendship !== null} onClose={onClose}>
            {friendship && (
                <>
                    <View>
                        <RamAvatar wool={friendship.friend.wool} bandana={friendship.friend.bandana} size={52} />
                        <View>
                            <Text>{friendship.friend.name}</Text>
                            <Text>{getFriendRoomText(room)}</Text>
                        </View>
                    </View>
                    <Pressable
                        accessibilityRole='button'
                        accessibilityState={{ disabled: isRemoving, busy: isRemoving }}
                        disabled={isRemoving}
                        onPress={onRemove}
                    >
                        {isRemoving && <Spinner />}
                        <Text>{isRemoving ? 'Removing…' : 'Remove friend'}</Text>
                    </Pressable>
                    {removeError !== '' && <FormError message={removeError} />}
                    <GameButton title='Cancel' variant='secondary' isDisabled={isRemoving} onPress={onClose} />
                </>
            )}
        </BottomSheet>
    );
}
