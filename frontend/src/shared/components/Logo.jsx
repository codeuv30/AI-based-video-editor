import { Link } from "react-router";
import PageTransition from "./PageTransition";

/** Shared FRAME logo, used by the navbar, footer and auth pages. */
const Logo = ({ onClick }) => (
  <PageTransition strips={10} stripColor={["#3F7254", "#223128"][(Math.floor(Math.random() * 2))]} to="/" onClick={onClick} className="logo" aria-label="FRAME home">
    <svg className="logo__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 17V7H15M9 11.5H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span>FRAME</span>
  </PageTransition>
);

export default Logo;
