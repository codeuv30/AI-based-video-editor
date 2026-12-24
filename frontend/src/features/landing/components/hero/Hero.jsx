import { Link } from "react-router";
import { Play } from "lucide-react";
import useScrollTo from "../../../../shared/hooks/useScrollTo";
import "./Hero.css";
import PageTransition from "../../../../shared/components/PageTransition";
import { useSelector } from "react-redux";

const Hero = () => {
  const scrollTo = useScrollTo();
  const user = useSelector((state) => state.auth.user);

  return (
    <section className="hero container" id="top">
      <h1>Raw footage in. Director’s cut out.</h1>
      <div className="hero__side">
        <p>
          Upload unedited camera rolls. FRAME inspects every scene, removes dead air, drafts an
          editing plan for your approval, and hands you a frame-accurate multitrack timeline.
        </p>
        <div className="hero__ctas">
          {!user ? (<>
          <PageTransition className="btn btn--primary btn--lg" to={"/register"} strips={10} stripColor={"#223128"}>Start editing free</PageTransition>
          <button type="button" className="btn btn--ghost btn--lg" onClick={() => scrollTo("workflow")}>
            <Play size={14} aria-hidden="true" />
            See how it works
          </button>
          </>): <><button type="button" className="btn btn--ghost btn--lg" onClick={() => scrollTo("workflow")}>
            <Play size={14} aria-hidden="true" />
            See how it works
          </button></>}
        </div>
      </div>
    </section>
  );
};

export default Hero;
