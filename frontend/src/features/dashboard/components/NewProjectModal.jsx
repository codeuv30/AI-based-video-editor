import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { X } from "lucide-react";
import useNavigateWithPageTransition from "../../../shared/components/NavigateWithPageTransition";
import "../stylesheets/NewProjectModal.css";

// Keep these in step with the backend's zod schema.
const RATIOS = ["16:9", "9:16", "1:1", "4:5"];
const RESOLUTIONS = ["720p", "1080p", "4K"];
const FPS = [24, 30, 60];
const SHORT_SIDE = { "720p": 720, "1080p": 1080, "4K": 2160 };

// The resolution names the shorter side; the ratio gives the other one.
const outputSize = (resolution, ratio) => {
  const [w, h] = ratio.split(":").map(Number);
  const unit = SHORT_SIDE[resolution] / Math.min(w, h);
  return `${Math.round(w * unit)} × ${Math.round(h * unit)}`;
};

const Choices = ({ legend, name, options, value, onChange, className, render }) => (
  <fieldset>
    <legend>{legend}</legend>
    <div className={className}>
      {options.map((option) => (
        <label key={option}>
          <input type="radio" name={name} checked={value === option} onChange={() => onChange(option)} />
          {render ? render(option) : option}
        </label>
      ))}
    </div>
  </fieldset>
);

const NewProjectModal = ({ onCreate, onClose }) => {
  const ref = useRef(null);
  const navigate = useNavigateWithPageTransition();
  const errors = useSelector((state) => state.project.errors);
  const [values, setValues] = useState({ name: "", resolution: "1080p", fps: 30, aspectRatio: "16:9" });
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  const set = (key, value) => setValues((current) => ({ ...current, [key]: value }));

  // Accepts an array or an object of errors, as strings or { message } / { msg }.
  const messages = Object.values(errors ?? {})
    .flat()
    .map((e) => (typeof e === "string" ? e : e?.message || e?.msg))
    .filter(Boolean);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setFailed(false);
    const data = await onCreate({ ...values, name: values.name.trim() || "Untitled project" }).catch(() => null);
    setBusy(false);
    if (!data?.project) return setFailed(true);
    onClose(); // close first: an open dialog sits above the transition strips
    navigate(`/editor/${data.project._id}`);
  };

  return (
    <dialog ref={ref} className="modal" aria-labelledby="new-project-title" onClose={onClose}>
      <form onSubmit={submit}>
        <header className="modal__head">
          <h2 id="new-project-title">Create New Project</h2>
          <button type="button" aria-label="Close" onClick={onClose}><X size={18} /></button>
        </header>

        <label className="modal__field">
          Project name
          <input value={values.name} onChange={(e) => set("name", e.target.value)} placeholder="Untitled project" autoFocus maxLength={100} />
        </label>

        <Choices
          legend="Aspect ratio" name="aspectRatio" className="ratios" options={RATIOS}
          value={values.aspectRatio} onChange={(v) => set("aspectRatio", v)}
          render={(ratio) => (
            <>
              <i style={{ aspectRatio: ratio.replace(":", "/") }} aria-hidden="true" />
              {ratio}
            </>
          )}
        />

        <div className="modal__row">
          <Choices legend="Resolution" name="resolution" className="segments" options={RESOLUTIONS}
            value={values.resolution} onChange={(v) => set("resolution", v)} />
          <Choices legend="FPS" name="fps" className="segments" options={FPS}
            value={values.fps} onChange={(v) => set("fps", v)} />
        </div>

        <p className="modal__output">
          Output <output>{outputSize(values.resolution, values.aspectRatio)} · {values.fps} fps</output>
        </p>

        {failed && <p role="alert">{messages.join(" ") || "Couldn’t create the project. Try again."}</p>}

        <footer className="modal__foot">
          <button type="button" className="btn modal__cancel" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn--primary" disabled={busy}>
            {busy ? "Creating…" : "Create Project"}
          </button>
        </footer>
      </form>
    </dialog>
  );
};

export default NewProjectModal;