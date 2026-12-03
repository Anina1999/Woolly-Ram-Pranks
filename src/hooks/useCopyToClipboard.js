import { useEffect, useState } from 'react';
import * as Clipboard from 'expo-clipboard';

export default function useCopyToClipboard() {
    const [isCopied, setIsCopied] = useState(false);

    const copy = async (text) => {
        await Clipboard.setStringAsync(text);
        setIsCopied(true);
    };

    useEffect(() => {
        if (!isCopied) {
            return;
        }

        const timerId = setTimeout(() => setIsCopied(false), 2000);

        return () => clearTimeout(timerId);
    }, [isCopied]);

    return { isCopied, copy };
}
