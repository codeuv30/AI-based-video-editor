/** Data and time helpers for the interactive timeline demo. */
export const FPS = 60;
export const RAW_SECONDS = 868; // 14:28
export const CUT_SECONDS = 258; // 04:18

// Positions are percentages of the finished cut.
const SPEECH = [[0, 19], [19, 17], [36, 25], [61, 14], [75, 25]];
// With "trim dead air" off, the same speech is spread apart by silent gaps.
const RAW_SPEECH = [[0, 12], [21, 11], [40, 17], [66, 9], [83, 17]];

export const getTracks = ({ trim, captions }) => {
  const speech = trim ? SPEECH : RAW_SPEECH;
  return [
    { id: "V1", name: "Video", color: "var(--clip-video)", clips: speech },
    { id: "V2", name: "Overlay", color: "var(--clip-overlay)", clips: [[22, 15], [58, 24]] },
    { id: "GFX", name: "Motion graphics", color: "var(--clip-graphic)", clips: [[3, 11], [86, 12]] },
    { id: "CAP", name: "Captions", color: "var(--clip-caption)", clips: captions ? speech.map(([l, w]) => [l + 1, w - 2]) : [] },
    { id: "DLG", name: "Dialogue", color: "var(--clip-dialogue)", clips: speech },
    { id: "MUS", name: "Music", color: "var(--clip-music)", clips: [[0, 100]] },
    { id: "SFX", name: "Sound effects", color: "var(--clip-sfx)", clips: [[18, 5], [59, 4], [93, 5]] },
  ];
};

const pad = (value) => String(value).padStart(2, "0");

export const formatTimecode = (seconds) => {
  const frames = Math.round(seconds * FPS);
  const total = Math.floor(frames / FPS);
  return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60, frames % FPS]
    .map(pad)
    .join(":");
};

export const formatDuration = (seconds) => `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;

const LINES = [
  "“We started with a single camera and an idea.”",
  "“Most of the footage was us waiting for light.”",
  "“Then the whole story clicked at sunrise.”",
  "“And that’s how we shipped v1 in six weeks.”",
];
export const captionAt = (progress) => LINES[Math.min(LINES.length - 1, Math.floor(progress * LINES.length))];
