import { initLang } from './i18n.js';
import { initRender } from './render.js?v=p1215d';
import { initForm } from './form.js';
import { initInteractions } from './interactions.js';
import { initFun } from './fun.js';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
initRender();
initForm();
initInteractions({ reducedMotion });
initLang();
initFun();
