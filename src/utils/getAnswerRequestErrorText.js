export default function getAnswerRequestErrorText(error) {
    if (error.code === 'REQUEST_GONE') {
        return 'This request is gone. It was cancelled or already answered.';
    }

    return "Couldn't answer the request. Check your connection and try again.";
}
