const STORAGE_KEY = 'skybound-flutter-settings';

const defaults = {
  muted: false,
  music: true,
  volume: 0.7,
  theme: 'day',
  best: 0
};

function readStoredSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return { ...defaults, ...stored };
  } catch (error) {
    console.warn('Saved settings could not be read; using defaults.', error);
    return { ...defaults };
  }
}

let settings = readStoredSettings();

export function getSettings() {
  return { ...settings };
}

export function updateSettings(changes) {
  settings = { ...settings, ...changes };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.warn('Settings could not be saved in this browser.', error);
  }
  return getSettings();
}

export function saveBestScore(score) {
  if (score <= settings.best) return settings.best;
  updateSettings({ best: score });
  return score;
}

export function getUnlockedThemeNames(best = settings.best) {
  return ['day', ...(best >= 8 ? ['sunset'] : []), ...(best >= 20 ? ['night'] : [])];
}
