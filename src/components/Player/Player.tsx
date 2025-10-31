import React, { useState } from 'react';
import styles from './Player.module.css';

const Player = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrack, setCurrentTrack] = useState(null);

    const play = () => {
        if (currentTrack) {
            // Logic to play the current track
            setIsPlaying(true);
        }
    };

    const pause = () => {
        // Logic to pause the current track
        setIsPlaying(false);
    };

    const skip = () => {
        // Logic to skip to the next track
        setCurrentTrack(null); // Replace with logic to get the next track
    };

    return (
        <div className={styles.player}>
            <button onClick={isPlaying ? pause : play}>
                {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button onClick={skip}>Skip</button>
        </div>
    );
};

export default Player;