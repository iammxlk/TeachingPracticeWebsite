/**
 * A soft glass-tap click, synthesised with Web Audio so no sound file ships.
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

/** Partials of the tap: a bright fundamental and a quieter glassy overtone. */
const PARTIALS = [
  { freq: 1760, gain: 1 },
  { freq: 2637, gain: 0.45 },
];

/** Play one tap. `pitch` shifts it slightly so a toggle can answer on/off. */
export function playClick(pitch = 1, volume = 0.045) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  const master = ac.createGain();
  master.gain.setValueAtTime(0.0001, t);
  master.gain.exponentialRampToValueAtTime(volume, t + 0.004);
  master.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  master.connect(ac.destination);

  for (const p of PARTIALS) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(p.freq * pitch, t);
    // A slight downward bend reads as a tap on glass rather than a beep
    osc.frequency.exponentialRampToValueAtTime(p.freq * pitch * 0.82, t + 0.08);
    g.gain.value = p.gain;
    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + 0.1);
  }
}
