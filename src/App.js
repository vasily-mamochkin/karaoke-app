// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React from 'react';
import KaraokePlayer from './components/KaraokePlayer';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Отображаем плеер */}
      <KaraokePlayer />
    </div>
  );
}

export default App;
// Назначение:
// •	Подключает стили (App.css).
// •	Рендерит компонент KaraokePlayer.
