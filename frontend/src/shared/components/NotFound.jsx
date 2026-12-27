import { Link, useLocation } from "react-router";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Logo from "./Logo";
import PageTransition from "./PageTransition";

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
      <PageTransition stripColor={["#3F7254", "#223128"][(Math.floor(Math.random() * 2))]} strips={10} to="/" className="btn btn--primary">Back to home</PageTransition>
    </main>
  );
};

export default NotFound;
