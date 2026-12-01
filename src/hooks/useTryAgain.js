import { useState } from 'react';

export default function useTryAgain(reload) {
    const [isRetrying, setIsRetrying] = useState(false);

    const handlePressTryAgain = async () => {
        setIsRetrying(true);
        await reload();
        setIsRetrying(false);
    };

    return { isRetrying, handlePressTryAgain };
}
