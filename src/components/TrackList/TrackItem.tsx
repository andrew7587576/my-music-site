import React from 'react';
import { Track } from '../../types';

interface TrackItemProps {
  track: Track;
  onPlay: (track: Track) => void;
}

const TrackItem: React.FC<TrackItemProps> = ({ track, onPlay }) => {
  return (
    <div className="track-item" onClick={() => onPlay(track)}>
      <img src={track.albumCover} alt={track.title} className="track-item__cover" />
      <div className="track-item__details">
        <h3 className="track-item__title">{track.title}</h3>
        <p className="track-item__artist">{track.artist}</p>
      </div>
    </div>
  );
};

export default TrackItem;