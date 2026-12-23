import "./App.css"; // Tailwind preflight
import "../shared/styles/index.css";
import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import useMediaQuery from "../shared/hooks/useMediaQuery";
import ScrollManager from "../shared/components/ScrollManager";
import AppRoutes from "./app.routes";
import { store } from "./app.store";
import GetMe from "../shared/components/GetMe";

function App() {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <Provider store={store}>
      <BrowserRouter>
        {/* Smooth scrolling is skipped entirely for reduced-motion users. */}
        {!reducedMotion && <ReactLenis root options={{ lerp: 0.1 }} />}
        <ScrollManager />
        <GetMe />
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
