const formatDuration = (durationInSeconds: number): string => {
    const minutes = Math.floor(durationInSeconds / 60);
    const seconds = durationInSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

const formatTrackTitle = (title: string): string => {
    return title.length > 30 ? title.slice(0, 27) + '...' : title;
};

export { formatDuration, formatTrackTitle };