import React from 'react';

const LyricsDisplay = ({ lyrics, currentTime }) => {
  return (
    <div className="lyrics">
      {lyrics.map((line, index) => (
        <p
          key={index}
          className={
            currentTime >= line.startTime && currentTime < line.endTime
              ? 'active'
              : ''
          }
        >
          {line.text}
        </p>
      ))}
    </div>
  );
};

export default LyricsDisplay;
