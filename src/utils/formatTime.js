export default function formatTime(seconds) {
    if (seconds === null) {
        return '—';
    }

    const minutes = Math.floor(seconds / 60);
    const restSeconds = seconds % 60;

    return `${minutes}:${String(restSeconds).padStart(2, '0')}`;
}
