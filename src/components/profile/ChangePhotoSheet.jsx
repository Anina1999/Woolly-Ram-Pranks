import { Pressable, StyleSheet, Text, View } from 'react-native';

import BottomSheet from '../common/BottomSheet';
import CameraIcon from '../icons/CameraIcon';
import FormError from '../common/FormError';
import GalleryIcon from '../icons/GalleryIcon';
import GameButton from '../common/GameButton/GameButton';
import PhotoOption from './PhotoOption';
import Spinner from '../common/Spinner';

import useIsOffline from '../../hooks/useIsOffline';

import { colors, fonts } from '../../styles/theme';

export default function ChangePhotoSheet({
    visible,
    isSaving,
    error,
    canOpenSettings,
    isCameraInfoVisible,
    onTakePhoto,
    onChooseFromGallery,
    onOpenSettings,
    onContinue,
    onNotNow,
    onClose,
}) {
    const isOffline = useIsOffline();

    return (
        <BottomSheet visible={visible} onClose={onClose}>
            {isCameraInfoVisible ? (
                <>
                    <Text style={styles.title}>Camera access</Text>
                    <Text style={styles.cameraInfo}>
                        Woolly Ram Pranks needs access to your camera to take your profile photo. Allow access?
                    </Text>
                    <GameButton title='Continue' onPress={onContinue} />
                    <GameButton title='Not now' variant='secondary' onPress={onNotNow} />
                </>
            ) : (
                <>
                    <Text style={styles.title}>Change photo</Text>
                    <View style={styles.options}>
                        <PhotoOption
                            icon={<CameraIcon />}
                            title='Take a photo'
                            subtitle='Use your camera'
                            isDisabled={isSaving || isOffline}
                            onPress={onTakePhoto}
                        />
                        <View style={styles.divider} />
                        <PhotoOption
                            icon={<GalleryIcon />}
                            variant='accent'
                            title='Choose from gallery'
                            subtitle='Pick a photo from your phone'
                            isDisabled={isSaving || isOffline}
                            onPress={onChooseFromGallery}
                        />
                    </View>
                    {isSaving && (
                        <View style={styles.saving}>
                            <Spinner />
                            <Text style={styles.savingText}>Saving your photo…</Text>
                        </View>
                    )}
                    {error !== '' && (
                        <View>
                            <FormError message={error} />
                            {canOpenSettings && (
                                <Pressable
                                    style={({ pressed }) => [
                                        styles.settingsLink,
                                        pressed && styles.settingsLinkPressed,
                                    ]}
                                    accessibilityRole='button'
                                    onPress={onOpenSettings}
                                >
                                    <Text style={styles.settingsLinkText}>Open settings</Text>
                                </Pressable>
                            )}
                        </View>
                    )}
                    <GameButton title='Cancel' variant='danger' isDisabled={isSaving} onPress={onClose} />
                </>
            )}
        </BottomSheet>
    );
}

const styles = StyleSheet.create({
    title: {
        fontFamily: fonts.display,
        fontSize: 24,
        lineHeight: 28,
        color: colors.text,
    },
    cameraInfo: {
        fontFamily: fonts.regular,
        fontSize: 15,
        lineHeight: 22,
        color: colors.modalText,
    },
    settingsLink: {
        alignSelf: 'flex-start',
        justifyContent: 'center',
        minHeight: 44,
        marginLeft: 22,
    },
    settingsLinkPressed: {
        opacity: 0.6,
    },
    settingsLinkText: {
        fontFamily: fonts.extraBold,
        fontSize: 14,
        color: colors.linkText,
        textDecorationLine: 'underline',
    },
    options: {
        overflow: 'hidden',
        borderRadius: 18,
        borderWidth: 2,
        borderColor: colors.cardBorder,
        backgroundColor: colors.card,
    },
    divider: {
        height: 2,
        marginHorizontal: 14,
        backgroundColor: colors.cardDivider,
    },
    saving: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    savingText: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.muted,
    },
});
