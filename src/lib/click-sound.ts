/**
 * An 8-bit blip, synthesised with Web Audio so no sound file ships.
 * It only ever plays in response to the visitor's own click, and the visitor
 * can turn it off; the choice is remembered in localStorage.
 */

export const SOUND_STORAGE_KEY = 'cdti-sound';
export const SOUND_CHANGE_EVENT = 'cdti-sound-change';

/** Elements whose activation earns a click sound. */
export const SOUND_TARGETS =
  'a[href], button, [role="button"], [role="tab"], summary, label, select, input[type="checkbox"], input[type="radio"]';

export function isSoundEnabled(): boolean {
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean) {
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, on ? 'on' : 'off');
  } catch {
    // Private browsing: the choice lasts for this page only
  }
  window.dispatchEvent(new CustomEvent(SOUND_CHANGE_EVENT, { detail: on }));
}

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctor =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/**
 * The blip is two notes a fourth apart (B5 then E6), stepped rather than slid,
 * the way an 8-bit sound chip changes pitch: a menu-select sound.
 */
const BLIP_STEPS = [
  { freq: 987.77, at: 0 },
  { freq: 1318.51, at: 0.035 },
];
const BLIP_LENGTH = 0.085;

/** Play one blip. The pitch argument shifts it so a toggle can answer on/off. */
export function playClick(pitch = 1, volume = 0.03) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;

  // Square wave through a low-pass: chiptune bite without the harsh top end
  const osc = ac.createOscillator();
  osc.type = 'square';
  for (const step of BLIP_STEPS) osc.frequency.setValueAtTime(step.freq * pitch, t + step.at);

  const tone = ac.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 4200;

  // Flat volume with hard edges, like a sound chip; 3ms ramps only stop clicks
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.003);
  gain.gain.setValueAtTime(volume, t + BLIP_LENGTH - 0.003);
  gain.gain.linearRampToValueAtTime(0, t + BLIP_LENGTH);

  osc.connect(tone).connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + BLIP_LENGTH + 0.01);
}
