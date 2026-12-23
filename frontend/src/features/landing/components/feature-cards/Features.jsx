import { AudioLines, Box, Captions, Clapperboard, Music2, Palette, ScanFace } from "lucide-react";
import Reveal from "../../../../shared/components/Reveal";
import "./Features.css";

const FEATURES = [
  {
    id: "timeline",
    title: "Multitrack tools for real edits",
    body: "Work across dedicated video, overlay, motion graphic, caption, dialogue, music, and SFX tracks with frame-accurate transport and contextual inspectors.",
    image: { src: "/images/Features-1.webp", width: 900, height: 900, alt: "Stacked video, text and audio layers of a multitrack edit" },
    chips: [
      { label: "Multi-track editing", icon: Clapperboard },
      { label: "Color grading", icon: Palette },
      { label: "Audio enhancement", icon: AudioLines },
      { label: "3D elements", icon: Box },
    ],
  },
  {
    id: "ai",
    title: "Prompt-driven refinements inside your cut",
    body: "Use Ask FRAME AI to duck background music, restyle captions, or apply subtle punch-in zooms without digging through menus.",
    image: { src: "/images/Features-2.webp", width: 1040, height: 780, alt: "A prompt reading “Add cinematic zoom” applied to a landscape shot" },
    chips: [
      { label: "AI zoom", icon: ScanFace },
      { label: "Auto captions", icon: Captions },
      { label: "Music ducking", icon: Music2 },
    ],
  },
];

const Features = () => (
  <section className="features section container" id="features">
    <Reveal className="section-heading">
      <h2>Built like a real NLE, not a toy wrapper</h2>
      <p>
        Seven dedicated tracks, frame-accurate transport, and AI refinements that happen inside your
        cut, where you can see them.
      </p>
    </Reveal>

    {FEATURES.map((feature) => (
      <Reveal as="article" className="feature" key={feature.id}>
        <div className="feature__media">
          <img {...feature.image} alt={feature.image.alt} loading="lazy" decoding="async" />
        </div>
        <div className="feature__content">
          <h3>{feature.title}</h3>
          <p>{feature.body}</p>
          <ul>
            {feature.chips.map(({ label, icon: Icon }) => (
              <li key={label}>
                <Icon size={18} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    ))}
  </section>
);

export default Features;
