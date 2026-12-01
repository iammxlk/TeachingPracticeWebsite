import { countAt, countBetween } from '@/lib/motion';

interface CountControllerOptions {
  initial: number;
  /** True when the number starts off screen and should count up on reveal. */
  startHidden: boolean;
  /** Animation length in ms; 0 means jump (reduced motion). */
  duration: number;
  now: () => number;
  schedule: (cb: (t: number) => void) => number;
  cancel: (id: number) => void;
  onChange: (value: number) => void;
}

export interface CountController {
  readonly shown: number;
  /** The underlying value changed (e.g. a filter). */
  setValue(value: number): void;
  /** The number scrolled into view for the first time. */
  reveal(): void;
  /** Land on the latest value immediately (e.g. before printing). */
  settle(): void;
  dispose(): void;
}

/**
 * Framework-free state for a count-up number. It always animates toward the
 * LATEST value: a value that changes while the number is still off screen is
 * remembered and used when it is revealed.
 */
export function createCountController(opts: CountControllerOptions): CountController {
  let target = opts.initial;
  let revealed = !opts.startHidden;
  let shown = revealed ? opts.initial : 0;
  let frame = 0;

  const set = (v: number) => {
    shown = v;
    opts.onChange(v);
  };

  const stop = () => {
    if (frame) opts.cancel(frame);
    frame = 0;
  };

  const animate = (from: number, to: number) => {
    stop();
    if (from === to || opts.duration <= 0) {
      set(to);
      return;
    }
    const start = opts.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / opts.duration);
      set(from === 0 ? countAt(to, p) : countBetween(from, to, p));
      frame = p < 1 ? opts.schedule(tick) : 0;
    };
    frame = opts.schedule(tick);
  };

  return {
    get shown() {
      return shown;
    },
    setValue(value) {
      target = value;
      if (revealed) animate(shown, value);
    },
    reveal() {
      if (revealed) return;
      revealed = true;
      animate(0, target);
    },
    settle() {
      stop();
      revealed = true;
      set(target);
    },
    dispose: stop,
  };
}
