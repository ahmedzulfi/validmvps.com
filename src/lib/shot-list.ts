/** /teardown/ : what gets recorded in the five minutes. The worry a founder picks gets the most time. */
export const worries = {
  unclear: "They don't get what it does",
  signup: "They sign up and leave",
  pay: "They use it but don't pay",
  slow: "It's slow or it breaks",
  phone: "It's bad on a phone",
  unsure: "I can't tell what's wrong",
};
export type Worry = keyof typeof worries;
export type Shot = { id: string; at: string; seconds: number; name: string; what: string; main: boolean };

const base = [
  { id: "first", seconds: 40, name: "First screen", what: "What a stranger thinks your app does, before reading twice" },
  { id: "signup", seconds: 50, name: "Signing up", what: "Every step and every wait until they're in" },
  { id: "task", seconds: 60, name: "The first real job", what: "Can they do the one thing they came for?" },
  { id: "pay", seconds: 40, name: "Paying", what: "Finding the price, and what happens up to the card form" },
  { id: "strain", seconds: 40, name: "Doing it wrong", what: "Back button, double taps, empty forms, a slow connection" },
];
const target: Record<Worry, { id: string; what: string }> = {
  unclear: { id: "first", what: "What they think it does, where they look first, and the words that lose them" },
  signup: { id: "signup", what: "Every step, every wait, and the screen where a new person would close the tab" },
  pay: { id: "pay", what: "When they first see a price, whether it makes sense there, and each step up to the card form" },
  slow: { id: "strain", what: "Slow connection, double taps, back button and empty forms, with what breaks" },
  phone: { id: "task", what: "The whole job on a phone: small buttons, hidden menus, forms behind the keyboard" },
  unsure: { id: "task", what: "The whole job from start to finish, saying out loud what's confusing" },
};
const FIXES = 30;
const EXTRA = 40;

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function shotList(worry: Worry): Shot[] {
  const pick = target[worry];
  let at = 0;
  return [
    ...base.map((shot) => (shot.id === pick.id ? { ...shot, seconds: shot.seconds + EXTRA, what: pick.what, main: true } : { ...shot, main: false })),
    { id: "fixes", seconds: FIXES, name: "Three fixes", what: "What to change first, in order", main: false },
  ].map((shot) => {
    const row = { ...shot, at: clock(at) };
    at += shot.seconds;
    return row;
  });
}
