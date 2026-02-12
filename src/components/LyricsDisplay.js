import React from 'react';

const LyricsDisplay = ({ lyrics, currentTime }) => {
  return (
    <div className="lyrics">
      {/* Проходим по всем строкам текста */}
      {lyrics.map((line, index) => (
        <p
          key={index}// Уникальный ключ
          className={
            // Если текущее время в интервале строки — добавляем класс 'active'
            currentTime >= line.startTime && currentTime < line.endTime
              ? 'active'
              : ''
          }
        >
          {/* // Отображаем текст строки */}
          {line.text}
        </p>
      ))}
    </div>
  );
};

export default LyricsDisplay;
// Как работает подсветка:
// •	Для каждой строки проверяем: currentTime ≥ startTime и currentTime < endTime.
// •	Если условие верно — строка получает класс active (красный цвет и жирный шрифт).

