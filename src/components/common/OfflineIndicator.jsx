import OfflineBadge from './OfflineBadge';

import useIsOffline from '../../hooks/useIsOffline';

export default function OfflineIndicator({ style }) {
    const isOffline = useIsOffline();

    if (!isOffline) {
        return null;
    }

    return <OfflineBadge style={style} />;
}
