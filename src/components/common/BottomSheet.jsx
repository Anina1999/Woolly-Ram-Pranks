import { StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';

import ModalPanel from './ModalPanel';

import useSheetSwipe from '../../hooks/useSheetSwipe';

import { colors } from '../../styles/theme';

export default function BottomSheet({ visible, onClose, children }) {
    const { swipeGesture, sheetStyle } = useSheetSwipe(visible, onClose);

    return (
        <ModalPanel visible={visible} variant='sheet' onClose={onClose} style={styles.sheet} animatedStyle={sheetStyle}>
            <GestureDetector gesture={swipeGesture}>
                <View style={styles.handleArea}>
                    <View style={styles.handle} />
                </View>
            </GestureDetector>
            {children}
        </ModalPanel>
    );
}

const styles = StyleSheet.create({
    sheet: {
        gap: 14,
        paddingTop: 10,
        paddingBottom: 24,
    },
    handleArea: {
        marginVertical: -10,
        paddingVertical: 10,
    },
    handle: {
        alignSelf: 'center',
        width: 44,
        height: 5,
        borderRadius: 3,
        backgroundColor: colors.sheetHandle,
    },
});
