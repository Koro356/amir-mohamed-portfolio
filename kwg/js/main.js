import { initLang } from './i18n.js';
import { initRender } from './render.js?v=p1215f';
import { initForm } from './form.js';
import { initInteractions } from './interactions.js';
import { initFun } from './fun.js';
import { initFlow } from './flow.js?v=p1215f';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
initRender();
initForm();
initInteractions({ reducedMotion });
initLang();
initFun();
initFlow({ reducedMotion });
