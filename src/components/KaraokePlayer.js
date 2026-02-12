import React, { useState, useRef } from 'react';
// Импортируем компонент отображения текста
import LyricsDisplay from './LyricsDisplay';
// Импортируем список песен из JSON
import songs from '../data/songs.json';

const KaraokePlayer = () => {
  // Состояние: текущая песня (по умолчанию — первая из списка)
  const [currentSong, setCurrentSong] = useState(songs[0]);
  // Состояние: текущее время воспроизведения (в секундах)
  const [currentTime, setCurrentTime] = useState(0);
  // Реф для аудиоэлемента (чтобы управлять плеером программно). useRef — это хук в React, позволяющий:
// сохранять ссылки на DOM‑элементы;
// хранить произвольные значения между рендерами компонента без вызова повторного рендеринга при их изменении.
  const audioRef = useRef(null);

  // Обработчик обновления времени при проигрывании
  const handleTimeUpdate = () => {
    // Сохраняем текущее время аудио в состояние
    setCurrentTime(audioRef.current.currentTime);
  };

  // Функция выбора новой песни
  const selectSong = (song) => {
    // Обновляем текущую песню
    setCurrentSong(song);
    // Останавливаем текущее аудио
    audioRef.current.pause();
    // Перезагружаем аудио (чтобы сменить источник)
    audioRef.current.load();
    // Запускаем воспроизведение
    audioRef.current.play();
  };

  return (
    <div className="karaoke-player">
      <h1>Караоке</h1>

      {/* Аудиоплеер */}
      <audio
        ref={audioRef}// Связываем реф с аудиоэлементом
        src={currentSong.audioSrc}// Источник аудио — из текущей песни
        onTimeUpdate={handleTimeUpdate}// Вызываем при изменении времени
        controls// Отображаем стандартные элементы управления
      />

      {/* Список кнопок для выбора песен  */}
      <div className="song-list">
        {songs.map((song) => (
          <button
           key={song.id}// Уникальный ключ для React
            onClick={() => selectSong(song)}// При клике — выбираем песню
            >
              {/* // Текст кнопки: название и исполнитель */}
            {song.title} — {song.artist} 
           </button>
        ))}
      </div>

      {/* Компонент отображения текста  */}
      <LyricsDisplay
       lyrics={currentSong.lyrics} // Передаем текст текущей песни
       currentTime={currentTime}// Передаем текущее время
     />
    </div>
  );
};

export default KaraokePlayer;

// Ключевые моменты:
// •	useState управляет текущей песней и временем воспроизведения.
// •	useRef даёт доступ к DOM элементу <audio> для управления воспроизведением.
// •	При выборе песни: останавливаем, перезагружаем и запускаем аудио.
// •	<LyricsDisplay> получает текст и время для подсветки строк.

