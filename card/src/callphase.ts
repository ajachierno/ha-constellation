/** Where a call has got to, as the user needs to know it: above all, whether to start talking. */

export type CallPhase = 'connecting' | 'ready' | 'hearing' | 'thinking' | 'speaking' | 'working';

export const PHASE_LABELS: Record<CallPhase, string> = {
  connecting: 'Connecting',
  ready: 'Connected, start talking',
  hearing: 'Listening',
  thinking: 'Thinking',
  speaking: 'Speaking',
  working: 'Working',
};

/** How long "Connected, start talking" stays when a call goes live, whatever else happens. */
export const READY_HOLD_MS = 1500;

/** Without a reply this long after the user stops, such as after a cough, it is their turn again. */
export const THINKING_MS = 10_000;

/** Follows one call at a time. `onChange` is told each new phase, and null when there is no call. */
export function createCallPhase(onChange: (phase: CallPhase | null) => void) {
  let on = false;
  let live = false;
  let held = false;
  let hearing = false;
  /** The user has finished, and the reply has yet to be heard. */
  let thinking = false;
  let speaking = false;
  /** A tool is running. */
  let working = false;
  let waiting: ReturnType<typeof setTimeout> | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let phase: CallPhase | null = null;

  function update(): void {
    let next: CallPhase | null = null;
    if (on && !live) next = 'connecting';
    else if (on && !held && hearing) next = 'hearing';
    else if (on && !held && speaking) next = 'speaking';
    else if (on && !held && working) next = 'working';
    else if (on && !held && thinking) next = 'thinking';
    else if (on) next = 'ready';
    if (next === phase) return;
    phase = next;
    onChange(phase);
  }

  function think(value: boolean): void {
    clearTimeout(waiting);
    thinking = value;
    if (value) {
      waiting = setTimeout(() => {
        thinking = false;
        update();
      }, THINKING_MS);
    }
  }

  return {
    /** The call button was pressed. */
    start(): void {
      on = true;
      live = held = hearing = speaking = working = false;
      think(false);
      update();
    },
    live(): void {
      if (!on || live) return;
      live = held = true;
      timer = setTimeout(() => {
        held = false;
        update();
      }, READY_HOLD_MS);
      update();
    },
    setHearing(value: boolean): void {
      if (on) think(hearing && !value);
      hearing = value;
      update();
    },
    setSpeaking(value: boolean): void {
      if (value) think(false);
      speaking = value;
      update();
    },
    /** A tool has started or finished. Once it has finished, the reply about it is still to come, unless one is playing. */
    setWorking(value: boolean): void {
      if (on && working && !value && !speaking) think(true);
      working = value;
      update();
    },
    end(): void {
      clearTimeout(timer);
      think(false);
      on = false;
      update();
    },
    get phase() {
      return phase;
    },
  };
}
