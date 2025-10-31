export interface Track {
    id: string;
    title: string;
    artist: string;
    album: string;
    duration: number; // duration in seconds
    coverImageUrl: string;
}

export interface User {
    id: string;
    username: string;
    email: string;
    playlists: Playlist[];
}

export interface Playlist {
    id: string;
    name: string;
    tracks: Track[];
}