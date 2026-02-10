import React, { useState, useRef } from 'react';
import LyricsDisplay from './LyricsDisplay';
import songs from '../data/songs.json';

const KaraokePlayer = () => {
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);

  // Обновление времени при проигрывании
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  // Выбор песни
  const selectSong = (song) => {
    setCurrentSong(song);
    audioRef.current.pause();
    audioRef.current.load();
    audioRef.current.play();
  };

  return (
    <div className="karaoke-player">
      <h1>Караоке</h1>

      {/* Плеер */}
      <audio
        ref={audioRef}
        src={currentSong.audioSrc}
        onTimeUpdate={handleTimeUpdate}
        controls
      />

      {/* Список песен */}
      <div className="song-list">
        {songs.map((song) => (
          <button key={song.id} onClick={() => selectSong(song)}>
            {song.title} — {song.artist}
          </button>
        ))}
      </div>

      {/* Текст */}
      <LyricsDisplay lyrics={currentSong.lyrics} currentTime={currentTime} />
    </div>
  );
};

export default KaraokePlayer;
