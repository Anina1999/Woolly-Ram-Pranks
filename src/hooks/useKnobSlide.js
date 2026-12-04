import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export default function useKnobSlide(isOn, distance) {
    const offset = useSharedValue(isOn ? distance : 0);

    useEffect(() => {
        offset.value = withTiming(isOn ? distance : 0, { duration: 180 });
    }, [isOn, distance]);

    return useAnimatedStyle(() => ({
        transform: [{ translateX: offset.value }],
    }));
}
