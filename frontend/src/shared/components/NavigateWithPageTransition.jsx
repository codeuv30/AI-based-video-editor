import { useCallback } from "react";
import { useNavigate } from "react-router";
import gsap from "gsap";

const useNavigateWithPageTransition = () => {
  const navigate = useNavigate();

  const navigateWithTransition = useCallback(
    (to, strips = 12, stripColor = "#376F60") => {
      const body = document.body;
      const pageTransitionScreen = document.createElement("div");
      const stripsElement = [];

      pageTransitionScreen.style.position = "fixed";
      pageTransitionScreen.style.inset = "0";
      pageTransitionScreen.style.width = "100vw";
      pageTransitionScreen.style.height = "100vh";
      pageTransitionScreen.style.zIndex = "9999";
      pageTransitionScreen.style.pointerEvents = "none";

      body.appendChild(pageTransitionScreen);

      const stripWidth = 100 / strips;

      for (let i = 0; i < strips; i++) {
        const stripEl = document.createElement("div");

        stripEl.style.width = `${stripWidth}vw`;
        stripEl.style.height = "0";
        stripEl.style.position = "absolute";
        stripEl.style.top = "0";
        stripEl.style.left = `${i * stripWidth}vw`;
        stripEl.style.backgroundColor = stripColor;

        stripsElement.push(stripEl);
        pageTransitionScreen.appendChild(stripEl);
      }

      gsap.to(stripsElement, {
        height: "100vh",
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.inOut",
        onComplete: () => {
          navigate(to);

          gsap.to(stripsElement, {
            height: "0vh",
            duration: 0.7,
            stagger: 0.06,
            ease: "power3.inOut",
            onComplete: () => {
              pageTransitionScreen.remove();
            },
          });
        },
      });
    },
    [navigate],
  );

  return navigateWithTransition;
};

export default useNavigateWithPageTransition;
