// Placeholder content. Replace with Redux state once /analyze and /edit exist.
export const suggestions = [
  { id: 1, title: "Trim 2 retakes", range: "04:12 – 06:24", text: "Remove 8.0s of false starts and dead air in Video 1." },
  { id: 2, title: "Add synced captions", range: "00:00 – 11:46", text: "Place timed subtitle blocks on the Text track." },
];

export const TOTAL_SECONDS = 706;

// position = where the clip starts on the timeline, in seconds
export const tracks = [
  { id: "text", label: "Text", type: "text", clips: [
    { id: "t1", name: "When we arrived on set", position: 0, duration: 170 },
    { id: "t2", name: "The key light was dialed in before rolling", position: 174, duration: 325 },
    { id: "t3", name: "Every angle matched", position: 503, duration: 203 },
  ] },
  { id: "graphics", label: "Graphics", type: "graphic", clips: [
    { id: "g1", name: "Lower third: Maya Lin", position: 184, duration: 127 },
  ] },
  { id: "video2", label: "Video 2", type: "video", clips: [
    { id: "v3", name: "Cutaway_Rig.mov", position: 346, duration: 113 },
  ] },
  { id: "video1", label: "Video 1", type: "video", main: true, clips: [
    { id: "v1", name: "Intro.mov", position: 0, duration: 170 },
    { id: "v2", name: "Interview.mov", position: 174, duration: 325, selected: true },
    { id: "v4", name: "B_Roll.mov", position: 503, duration: 203 },
  ] },
  { id: "audio", label: "Audio", type: "audio", clips: [
    { id: "a1", name: "Intro audio", position: 0, duration: 170 },
    { id: "a2", name: "Interview audio", position: 174, duration: 325 },
    { id: "a3", name: "B-roll audio", position: 503, duration: 203 },
  ] },
];