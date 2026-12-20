import { ColorContextProvider } from "../shared/contexts/ColorContext";
import { MotionConfig } from "motion/react";
import "./App.css";
import { RouterProvider } from "react-router";
import { routes } from "./app.routes";
import { useEffect } from "react";
import { ReactLenis } from "lenis/react";
import { Provider } from "react-redux";
import { store } from "./app.store";

function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <Provider store={store}>
      <ReactLenis root options={{ lerp: 0.1 }}>
        <ColorContextProvider>
          <MotionConfig reducedMotion="user">
            <RouterProvider router={routes} />
          </MotionConfig>
        </ColorContextProvider>
      </ReactLenis>
    </Provider>
  );
}

export default App;
