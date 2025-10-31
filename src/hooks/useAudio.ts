import { useState, useRef, useEffect } from 'react';

const useAudio = (url: string) => {
    const [audio] = useState(new Audio(url));
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const intervalRef = useRef<NodeJS.Timer | null>(null);

    const play = () => {
        audio.play();
        setIsPlaying(true);
    };

    const pause = () => {
        audio.pause();
        setIsPlaying(false);
    };

    const skip = (time: number) => {
        audio.currentTime = time;
    };

    useEffect(() => {
        audio.addEventListener('loadedmetadata', () => {
            setDuration(audio.duration);
        });

        audio.addEventListener('timeupdate', () => {
            setCurrentTime(audio.currentTime);
        });

        return () => {
            audio.pause();
            audio.src = '';
        };
    }, [audio]);

    useEffect(() => {
        if (isPlaying) {
            intervalRef.current = setInterval(() => {
                setCurrentTime(audio.currentTime);
            }, 1000);
        } else {
            clearInterval(intervalRef.current!);
        }

        return () => clearInterval(intervalRef.current!);
    }, [isPlaying, audio]);

    return {
        isPlaying,
        play,
        pause,
        skip,
        duration,
        currentTime,
    };
};

export default useAudio;