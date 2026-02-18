import React, { useState, useRef, useEffect } from 'react';
import LyricsDisplay from './LyricsDisplay';
import songs from '../data/songs.json';


const KaraokePlayer = () => {
  // Состояние: текущая выбранная песня (по умолчанию — первая из списка)
  const [currentSong, setCurrentSong] = useState(songs[0]);

  
  // Состояние: текущее время воспроизведения в секундах
  const [currentTime, setCurrentTime] = useState(0);
  
  // Состояние: флаг загрузки аудио (для отображения спиннера)
  const [isLoading, setIsLoading] = useState(false);
  
  // Реф для доступа к DOM-элементу <audio>
  const audioRef = useRef(null);


  useEffect(() => {
  // Сохраняем текущее значение ref в локальную переменную
  const audioElement = audioRef.current;

  return () => {
    // Используем сохранённое значение, а не audioRef.current
    audioElement?.removeEventListener('canplaythrough', null);
    audioElement?.removeEventListener('error', null);
  };
}, [currentSong]);



  // Обработчик выбора новой песни
  const selectSong = (song) => {
    // 1. Обновляем состояние: текущая песня
    setCurrentSong(song);
    
    // 2. Устанавливаем флаг загрузки
    setIsLoading(true);
    
    // 3. Останавливаем текущее воспроизведение
    audioRef.current.pause();
    
    // 4. Меняем источник аудио на новый
    audioRef.current.src = song.audioSrc;
    
    // 5. Добавляем слушатель: готово к воспроизведению
    audioRef.current.addEventListener('canplaythrough', () => {
      setIsLoading(false); // Снимаем флаг загрузки
      audioRef.current.play(); // Запускаем воспроизведение
    }, { once: true }); // Слушатель сработает один раз
    
    // 6. Добавляем слушатель: ошибка загрузки
    audioRef.current.addEventListener('error', () => {
      setIsLoading(false); // Снимаем флаг загрузки
      console.error('Ошибка загрузки аудио:', song.audioSrc);
      alert('Не удалось загрузить аудио. Проверьте путь к файлу.');
    }, { once: true });
    
    // 7. Запускаем загрузку нового источника
    audioRef.current.load();
  };

  // Обработчик обновления времени при воспроизведении
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  return (
    <div className="karaoke-player">
      <h1>Караоке</h1>

      {/* Аудиоплеер: связываем реф, задаём источник и обработчики */}
      <audio
        ref={audioRef}
        src={currentSong.audioSrc}
        onTimeUpdate={handleTimeUpdate}
        controls
      />

      {/* Индикатор загрузки (появляется во время загрузки аудио) */}
      {isLoading && (
        <div className="loader">
          Загружается...
        </div>
      )}

      {/* Список кнопок для выбора песен */}
      <div className="song-list">
        {songs.map((song) => (
          <button
            key={song.id} // Уникальный ключ для React
            onClick={() => selectSong(song)} // При клике — выбираем песню
            disabled={isLoading} // Блокируем кнопки во время загрузки
          >
            {song.title} — {song.artist}
          </button>
        ))}
      </div>

      {/* Компонент отображения текста: передаём текст и время */}
      <LyricsDisplay
        lyrics={currentSong.lyrics}
        currentTime={currentTime}
      />
    </div>
  );
};

export default KaraokePlayer;
