import { StyleSheet, View } from 'react-native';

import ModalPanel from './ModalPanel';

import { colors } from '../../styles/theme';

export default function BottomSheet({ visible, onClose, children }) {
    return (
        <ModalPanel visible={visible} variant='sheet' onClose={onClose} style={styles.sheet}>
            <View style={styles.handle} />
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
    handle: {
        alignSelf: 'center',
        width: 44,
        height: 5,
        borderRadius: 3,
        backgroundColor: colors.sheetHandle,
    },
});
