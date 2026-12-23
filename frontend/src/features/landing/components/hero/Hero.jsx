import { Link } from "react-router";
import { Play } from "lucide-react";
import useScrollTo from "../../../../shared/hooks/useScrollTo";
import "./Hero.css";

const Hero = () => {
  const scrollTo = useScrollTo();

  return (
    <section className="hero container" id="top">
      <h1>Raw footage in. Director’s cut out.</h1>
      <div className="hero__side">
        <p>
          Upload unedited camera rolls. FRAME inspects every scene, removes dead air, drafts an
          editing plan for your approval, and hands you a frame-accurate multitrack timeline.
        </p>
        <div className="hero__ctas">
          <Link to="/register" className="btn btn--primary btn--lg">Start editing free</Link>
          <button type="button" className="btn btn--ghost btn--lg" onClick={() => scrollTo("workflow")}>
            <Play size={14} aria-hidden="true" />
            See how it works
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
