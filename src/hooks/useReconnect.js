import { useEffect, useRef } from 'react';

import useIsOffline from './useIsOffline';

export default function useReconnect(onReconnect) {
    const isOffline = useIsOffline();
    const wasOfflineRef = useRef(false);

    useEffect(() => {
        if (isOffline) {
            wasOfflineRef.current = true;
            return;
        }

        if (wasOfflineRef.current) {
            wasOfflineRef.current = false;
            onReconnect();
        }
    }, [isOffline]);
}
