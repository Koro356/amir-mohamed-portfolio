import { initLang } from './i18n.js';
import { initRender } from './render.js';
import { initForm } from './form.js';
import { initInteractions } from './interactions.js';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
initRender();
initForm();
initInteractions({ reducedMotion });
initLang();
