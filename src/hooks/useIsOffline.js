import { useNetInfo } from '@react-native-community/netinfo';

export default function useIsOffline() {
    const { isConnected } = useNetInfo();

    return isConnected === false;
}
