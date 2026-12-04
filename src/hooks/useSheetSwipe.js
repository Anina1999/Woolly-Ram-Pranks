import { useEffect } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';
import { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const CLOSE_DISTANCE = 100;
const CLOSE_SPEED = 800;
const OFF_SCREEN = 600;

export default function useSheetSwipe(visible, onClose) {
    const offset = useSharedValue(0);

    useEffect(() => {
        if (visible) {
            offset.value = 0;
        }
    }, [visible]);

    const swipeGesture = usePanGesture({
        activeOffsetY: 10,
        onUpdate: (event) => {
            offset.value = Math.max(event.translationY, 0);
        },
        onDeactivate: (event) => {
            if (event.translationY > CLOSE_DISTANCE || event.velocityY > CLOSE_SPEED) {
                offset.value = withTiming(OFF_SCREEN, { duration: 200 }, (isFinished) => {
                    if (isFinished) {
                        scheduleOnRN(onClose);
                    }
                });
                return;
            }

            offset.value = withSpring(0);
        },
    });

    const sheetStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: offset.value }],
    }));

    return { swipeGesture, sheetStyle };
}
