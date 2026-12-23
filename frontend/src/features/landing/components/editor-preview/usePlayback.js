import { useEffect, useState } from "react";

/** A looping playhead. `progress` runs from 0 to 1 over `loopSeconds`. */
export default function usePlayback({ loopSeconds = 20, start = 0.3 } = {}) {
  const [progress, setProgress] = useState(start);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const delta = Math.max(0, now - last) / 1000;
      last = now;
      setProgress((value) => (value + delta / loopSeconds) % 1);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, loopSeconds]);

  return { progress, setProgress, playing, setPlaying };
}
