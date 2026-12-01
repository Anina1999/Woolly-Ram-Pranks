export default function getFriendRequestErrorText(error) {
    if (error.code === '23505') {
        return "You're already friends or a request is waiting.";
    }

    return "Couldn't reach the farm. Check your connection and try again.";
}
