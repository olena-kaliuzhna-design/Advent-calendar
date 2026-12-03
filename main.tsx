import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import App from './App';
import './styles.css';
// Some animated elements (map clusters, day intro, etc.) are not always on screen — skip them silently.
gsap.config({ nullTargetWarn: false });
createRoot(document.getElementById('root')!).render(<App />);
