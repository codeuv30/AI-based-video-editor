import Logo from "../../../shared/components/Logo";
import useDocumentTitle from "../../../shared/hooks/useDocumentTitle";
import Showcase from "./Showcase";
import "../stylesheets/AuthStyles.css";

/** Shared chrome for the auth pages: form column plus a footage panel. */
const AuthLayout = ({ pageTitle, title, subtitle, children, footer }) => {
  useDocumentTitle(pageTitle);

  return (
    <div className="auth">
      <main className="auth__main">
        <div className="auth__brand">
          <Logo />
          <span>Director suite</span>
        </div>
        <div className="auth__panel">
          <h1>{title}</h1>
          <p className="auth__subtitle">{subtitle}</p>
          {children}
          <p className="auth__footer">{footer}</p>
        </div>
      </main>

      <Showcase />
    </div>
  );
};

export default AuthLayout;