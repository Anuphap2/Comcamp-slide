import './styles/index.css';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { App, classic } from './App.jsx';
import './styles/course-portrait.css';
import './styles/page-turn.css';

// Existing demos bind to their controls once, after React commits the deck.
const root = createRoot(document.getElementById('root'));
flushSync(() => root.render(<App />));
require('./demos/electronics.js');
require('./demos/sensors.js');
require('./demos/workshop.js');
if (classic) {
  require('./demos/examples.js');

  require('./demos/dashboard.js');
  require('./demos/telemetry.js');
}
require('./deck.js').startDeck();
