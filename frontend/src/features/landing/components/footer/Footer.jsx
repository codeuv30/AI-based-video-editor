import { Link } from "react-router";
import Logo from "../../../../shared/components/Logo";
import { Github, Twitter, Youtube } from "./SocialIcons";
import "./Footer.css";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Timeline Editor", href: "/#editor" },
      { label: "Workflow", href: "/#workflow" },
      { label: "Features", href: "/#features" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "New Project", href: "/dashboard/new-project" },
      { label: "Changelog", href: "/changelog" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/register" },
    ],
  },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com", Icon: Github },
  { label: "Twitter", href: "https://twitter.com", Icon: Twitter },
  { label: "YouTube", href: "https://youtube.com", Icon: Youtube },
];

const Footer = () => (
  <footer className="footer">
    <div className="footer__grid container">
      <div className="footer__brand">
        <Logo />
        <p>Precision AI video editing, from raw footage to director’s cut.</p>
        <div className="footer__socials">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <Icon width={18} height={18} />
            </a>
          ))}
        </div>
      </div>

      {COLUMNS.map((column) => (
        <nav className="footer__col" key={column.title} aria-label={column.title}>
          <h2>{column.title}</h2>
          {column.links.map(({ label, href }) => (
            <Link key={label} to={href}>{label}</Link>
          ))}
        </nav>
      ))}
    </div>

    <div className="footer__bottom container">
      <span>© {new Date().getFullYear()} FRAME. Precision AI video editing.</span>
      <div>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
