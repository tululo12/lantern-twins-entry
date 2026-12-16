// LANTERN TWINS — data: palettes, difference pool, levels.
// A difference is one big, instantly readable change between the twin panels.
// Each entry mutates scene params for the right panel; cx/cy/r are panel-normalised.
export const PALETTES = [
  { name: 'Golden Dusk', sky: ['#8a5cf0', '#ff5ea8', '#ff9e4a', '#ffe08a'],
    mtnFar: '#8a6ae0', mtnMid: '#6a4ac0', mtnNear: '#4a3486',
    lake: ['#ffb36b', '#1fb8d8', '#0f6a94'], shore: '#f7c98a', ground: '#eda45e' },
  { name: 'Magenta Night', sky: ['#5a3ab8', '#c23aa8', '#ff5e8a', '#ffb36b'],
    mtnFar: '#6a4ac0', mtnMid: '#4a3486', mtnNear: '#33245e',
    lake: ['#ff8ab8', '#1f8ad8', '#124a7e'], shore: '#eda878', ground: '#d88452' },
  { name: 'Teal Dawn', sky: ['#2a8ad8', '#2ec9c9', '#8ae8b8', '#fff0a8'],
    mtnFar: '#4a94d8', mtnMid: '#2f74b8', mtnNear: '#1e5486',
    lake: ['#ffe98a', '#1fd8b8', '#0f6a94'], shore: '#f7d294', ground: '#f0bc72' },
];
export const BASE = {
  moon: 'crescent', bigLantern: '#e83a3a', awning2: '#ff5e9e', koi: true,
  flag: true, umbrella: '#ffd23a', cat: '#241a33', boatLamp: '#ffb02e',
  firework: '#ffd23a', blossomL: '#ffb7d5', signShape: 'circle',
  lanternMid: '#ff8a3a', kite: true, drum: '#c94a3a', pagodaLamp: '#ffd98a',
  bridgeLamps: 5, shootingStar: false, crane: '#ffffff',
};

// Pool of 18 giant difference types. r = click radius (panel-normalised).
export const DIFF_POOL = [
  { id: 'moon',        key: 'moon',        to: 'full',     cx: 0.820, cy: 0.130, r: 0.095, label: 'Crescent moon becomes full' },
  { id: 'bigLantern',  key: 'bigLantern',  to: '#2e7bff',  cx: 0.150, cy: 0.310, r: 0.105, label: 'Giant lantern turns blue' },
  { id: 'awning2',     key: 'awning2',     to: '#2ec95e',  cx: 0.300, cy: 0.585, r: 0.095, label: 'Pink stall roof turns green' },
  { id: 'koi',         key: 'koi',         to: false,      cx: 0.300, cy: 0.905, r: 0.105, label: 'Giant orange koi vanishes' },
  { id: 'flag',        key: 'flag',        to: false,      cx: 0.500, cy: 0.730, r: 0.085, label: 'Bridge flag vanishes' },
  { id: 'umbrella',    key: 'umbrella',    to: '#9b4dff',  cx: 0.660, cy: 0.535, r: 0.100, label: 'Yellow parasol turns purple' },
  { id: 'cat',         key: 'cat',         to: '#ff7a2e',  cx: 0.115, cy: 0.495, r: 0.085, label: 'Rooftop cat turns orange' },
  { id: 'boatLamp',    key: 'boatLamp',    to: '#2ee6c9',  cx: 0.140, cy: 0.855, r: 0.090, label: 'Boat lantern turns teal' },
  { id: 'firework',    key: 'firework',    to: '#ff4dd8',  cx: 0.300, cy: 0.150, r: 0.100, label: 'Firework turns magenta' },
  { id: 'blossomL',    key: 'blossomL',    to: '#ff7a2e',  cx: 0.060, cy: 0.420, r: 0.095, label: 'Sakura turns orange' },
  { id: 'signShape',   key: 'signShape',   to: 'diamond',  cx: 0.480, cy: 0.665, r: 0.080, label: 'Round sign becomes diamond' },
  { id: 'lanternMid',  key: 'lanternMid',  to: '#2ee66b',  cx: 0.500, cy: 0.270, r: 0.095, label: 'Middle lantern turns green' },
  { id: 'kite',        key: 'kite',        to: false,      cx: 0.405, cy: 0.185, r: 0.085, label: 'Kite vanishes' },
  { id: 'drum',        key: 'drum',        to: '#2e7bff',  cx: 0.885, cy: 0.720, r: 0.085, label: 'Festival drum turns blue' },
  { id: 'pagodaLamp',  key: 'pagodaLamp',  to: '#ff4d6d',  cx: 0.705, cy: 0.395, r: 0.090, label: 'Pagoda windows turn pink' },
  { id: 'bridgeLamps', key: 'bridgeLamps', to: 2,          cx: 0.350, cy: 0.840, r: 0.085, label: 'Bridge lamps go out' },
  { id: 'shootingStar',key: 'shootingStar',to: true,       cx: 0.565, cy: 0.090, r: 0.090, label: 'Shooting star appears' },
  { id: 'crane',       key: 'crane',       to: '#ffd23a',  cx: 0.625, cy: 0.200, r: 0.080, label: 'Paper crane turns gold' },
];
const byId = Object.fromEntries(DIFF_POOL.map(d => [d.id, d]));
const pick = ids => ids.map(id => byId[id]);

// Three levels, seven giant differences each, drawn from the 18-type pool.
export const LEVELS = [
  { palette: 0, diffs: pick(['bigLantern', 'moon', 'awning2', 'koi', 'umbrella', 'cat', 'flag']) },
  { palette: 1, diffs: pick(['firework', 'lanternMid', 'blossomL', 'signShape', 'boatLamp', 'drum', 'kite']) },
  { palette: 2, diffs: pick(['shootingStar', 'crane', 'pagodaLamp', 'bridgeLamps', 'bigLantern', 'koi', 'umbrella']) },
];
export const STALL_COLORS = ['#e83a5e', '#ff5e9e', '#2e9bff', '#ffb02e', '#7a4dff'];
export const STALL_WALLS = ['#fff3d9', '#ffe9ec', '#e9f4ff', '#fff7e0', '#f0eaff'];
