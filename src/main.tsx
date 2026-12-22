import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// The page is drawn once, in its own font. Drawn first in a stand-in font, lines wrap
// differently, and everything below them moves when the real font arrives.
const font = document.fonts.load('1em "Mona Sans Variable"').catch(() => undefined);
const longEnough = new Promise((resolve) => setTimeout(resolve, 1500));

Promise.race([font, longEnough]).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
