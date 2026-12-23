import Reveal from "../../../../shared/components/Reveal";
import "./Workflow.css";

const STEPS = [
  { title: "Upload", heading: "Drop raw footage", body: "MP4, MOV, or WEBM up to 4K with target aspect ratio and pacing." },
  { title: "Analyze", heading: "7-stage inspection", body: "Detects scenes, transcribes speech, and isolates dead air." },
  { title: "Review", heading: "Approve the plan", body: "Inspect the 4-act breakdown and toggle color, captions, or music." },
  { title: "Edit", heading: "Refine on timeline", body: "Split, trim, color-grade, and prompt Ask FRAME AI across 7 tracks." },
  { title: "Export", heading: "Render master MP4", body: "Export at 720p, 1080p, or 4K up to 60 FPS with instant download." },
];

const Workflow = () => (
  <section className="workflow section container" id="workflow">
    <Reveal className="section-heading">
      <h2>Transparent from raw file to final export</h2>
      <p>Every decision is inspectable before a single frame is rendered.</p>
    </Reveal>

    <ol className="workflow__steps">
      {STEPS.map((step, index) => (
        <Reveal as="li" key={step.title} delay={index * 90}>
          <p className="workflow__stage">
            <span>{index + 1}</span>
            {step.title}
          </p>
          <h3>{step.heading}</h3>
          <p>{step.body}</p>
        </Reveal>
      ))}
    </ol>
  </section>
);

export default Workflow;
