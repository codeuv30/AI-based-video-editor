import { Link, useLocation } from "react-router";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Logo from "./Logo";

const NotFound = () => {
  const { pathname } = useLocation();
  useDocumentTitle("Page not available");

  return (
    <main className="notfound">
      <Logo />
      <p className="notfound__code">00:00:04:04</p>
      <h1>This page isn’t available yet</h1>
      <p>
        There’s nothing at <code>{pathname}</code>. Head back to the home page to keep exploring.
      </p>
      <Link to="/" className="btn btn--primary">Back to home</Link>
    </main>
  );
};

export default NotFound;
