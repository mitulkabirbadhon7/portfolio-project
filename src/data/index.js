/**
 * Central barrel export for all portfolio data modules.
 * Components import from `src/data` so individual data files can be
 * edited or reorganized without changing component imports.
 */
export {
  PROFILE_DATA,
  NAVIGATION_ITEMS,
  CORE_SKILLS,
  SKILL_MATRIX,
} from './profile';
export { PROJECT_CATEGORIES, PROJECT_LIST } from './projects';
export { EDUCATION_LIST } from './education';
