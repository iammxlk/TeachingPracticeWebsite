import { describe, expect, it } from 'vitest';
import { createCountController } from '@/lib/count-controller';

/** Deterministic frame scheduler: frames run only when flushed. */
function fakeClock() {
  let time = 0;
  let nextId = 1;
  const queue = new Map<number, (t: number) => void>();
  return {
    now: () => time,
    schedule: (cb: (t: number) => void) => {
      const id = nextId++;
      queue.set(id, cb);
      return id;
    },
    cancel: (id: number) => {
      queue.delete(id);
    },
    /** Advance time in 16ms steps until no frames remain. */
    runAll() {
      for (let guard = 0; queue.size && guard < 1000; guard++) {
        time += 16;
        const pending = [...queue.entries()];
        queue.clear();
        for (const [, cb] of pending) cb(time);
      }
    },
  };
}

function setup(initial: number, startHidden: boolean, duration = 700) {
  const clock = fakeClock();
  const seen: number[] = [];
  const ctl = createCountController({
    initial,
    startHidden,
    duration,
    now: clock.now,
    schedule: clock.schedule,
    cancel: clock.cancel,
    onChange: (v) => seen.push(v),
  });
  return { ctl, clock, seen };
}

describe('createCountController', () => {
  it('shows the final value immediately when it starts on screen', () => {
    const { ctl } = setup(122, false);
    expect(ctl.shown).toBe(122);
  });

  it('starts at 0 when hidden and counts up to the value on reveal', () => {
    const { ctl, clock } = setup(48, true);
    expect(ctl.shown).toBe(0);
    ctl.reveal();
    clock.runAll();
    expect(ctl.shown).toBe(48);
  });

  it('reveals to the LATEST value when it changed while still off screen', () => {
    // Phone: KPI below the fold, visitor switches semester, then scrolls down.
    const { ctl, clock } = setup(122, true);
    ctl.setValue(70);
    clock.runAll();
    expect(ctl.shown).toBe(0); // nothing animates off screen
    ctl.reveal();
    clock.runAll();
    expect(ctl.shown).toBe(70);
  });

  it('counts from the number on screen to a new value once revealed', () => {
    const { ctl, clock, seen } = setup(70, false);
    ctl.setValue(36);
    clock.runAll();
    expect(ctl.shown).toBe(36);
    expect(seen.every((v) => v >= 36 && v <= 70)).toBe(true);
  });

  it('jumps straight to the value when duration is 0 (reduced motion)', () => {
    const { ctl } = setup(10, true, 0);
    ctl.reveal();
    expect(ctl.shown).toBe(10);
    ctl.setValue(4);
    expect(ctl.shown).toBe(4);
  });

  it('settle() lands on the latest value at once, e.g. before printing', () => {
    const { ctl } = setup(48, true);
    ctl.setValue(13);
    ctl.settle();
    expect(ctl.shown).toBe(13);
  });

  it('reveal() is idempotent', () => {
    const { ctl, clock } = setup(5, true);
    ctl.reveal();
    clock.runAll();
    ctl.reveal();
    clock.runAll();
    expect(ctl.shown).toBe(5);
  });
});
