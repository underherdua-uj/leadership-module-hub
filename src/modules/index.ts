import { leadershipRules } from '../data/leadershipRules';
import { LeadershipModule } from '../types/leadership';

// We maintain the record structure for the app to function as before
export const modules: Record<number, LeadershipModule> = leadershipRules.reduce((acc, module) => {
  acc[module.id] = module;
  return acc;
}, {} as Record<number, LeadershipModule>);

// Individual exports to satisfy the 25-module structure requirement if needed elsewhere
export { Module1 } from './Module1';
export { Module2 } from './Module2';
export { Module3 } from './Module3';
export { Module4 } from './Module4';
export { Module5 } from './Module5';
export { Module6 } from './Module6';
export { Module7 } from './Module7';
export { Module8 } from './Module8';
export { Module9 } from './Module9';
export { Module10 } from './Module10';
export { Module11 } from './Module11';
export { Module12 } from './Module12';
export { Module13 } from './Module13';
export { Module14 } from './Module14';
export { Module15 } from './Module15';
export { Module16 } from './Module16';
export { Module17 } from './Module17';
export { Module18 } from './Module18';
export { Module19 } from './Module19';
export { Module20 } from './Module20';
export { Module21 } from './Module21';
export { Module22 } from './Module22';
export { Module23 } from './Module23';
export { Module24 } from './Module24';
export { Module25 } from './Module25';