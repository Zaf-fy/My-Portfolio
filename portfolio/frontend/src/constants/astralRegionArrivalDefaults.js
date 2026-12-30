/**
 * Shared Default Configuration and Timing Constants for the Astral Region Arrival System.
 */

export const ASTRAL_REGION_CONFIG = [
  { id: 'home', navigationKey: 'home', arrivalType: 'summoning' },
  { id: 'about', navigationKey: 'about', arrivalType: 'profile-unlock' },
  { id: 'abilities', navigationKey: 'abilities', arrivalType: 'ability-activation' },
  { id: 'projects', navigationKey: 'quests', arrivalType: 'quest-deployment' },
  { id: 'journey', navigationKey: 'journey', arrivalType: 'path-illumination' },
  { id: 'achievements', navigationKey: 'achievements', arrivalType: 'achievement-unlock' },
  { id: 'constellation', navigationKey: 'achievements', arrivalType: 'constellation-formation' },
  { id: 'contact', navigationKey: 'contact', arrivalType: 'portal-channel' }
];

export const REGION_VISIT_TYPES = {
  INITIAL_LOAD: 'initial-load',
  FIRST_VISIT: 'first-visit',
  DOWNWARD_REVISIT: 'downward-revisit',
  UPWARD_RECALL: 'upward-recall',
  NAVIGATION_JUMP: 'navigation-jump'
};

export const REGION_ARRIVAL_TIMINGS = {
  backgroundFocus: 420,
  badgeReveal: 220,
  headingReveal: 440,
  primaryContent: 520,
  supportingContent: 500,
  firstVisitTotal: 1100,
  downwardRevisitTotal: 620,
  upwardRecallTotal: 460,
  navigationJumpTotal: 950,
  cardStagger: 80,
  pathNodeStagger: 160,
  cooldown: 900
};
