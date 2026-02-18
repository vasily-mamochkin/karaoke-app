// 
import React from 'react';

const LyricsDisplay = ({ lyrics, currentTime }) => {
  return (
    <div className="lyrics">
      {/* Проходим по всем строкам текста */}
      {lyrics.map((line, index) => (
        <p
          key={index}
          className={
            currentTime >= line.startTime && currentTime < line.endTime
              ? 'active'
              : ''
          }
        >
          {/* Отображаем текст строки */}
          {line.text}
        </p>
      ))}
    </div>
  );
};

export default LyricsDisplay;
