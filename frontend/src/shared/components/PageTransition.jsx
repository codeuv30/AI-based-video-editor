import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const PageTransition = ({
  children,
  className,
  ariaCurrent,
  onClick,
  to,
  strips,
  stripColor,
}) => {
  const navigate = useNavigate();

  if ((to === "/" && window.location.pathname === "/") || to.startsWith("/#")) {
    return (
      <a
        className={className}
        onClick={() => onClick}
        aria-current={ariaCurrent}
      >
        {children}
      </a>
    );
  }

  function pageTransition({ to, strips, stripColor }) {
    const body = document.querySelector("body");
    const pageTransitionScreen = document.createElement("div");
    const stripsElement = [];

    pageTransitionScreen.style.position = "fixed";
    pageTransitionScreen.style.top = 0;
    pageTransitionScreen.style.left = 0;
    pageTransitionScreen.style.zIndex = 999;
    pageTransitionScreen.style.overflow = "hidden";
    pageTransitionScreen.style.width = "100%";
    pageTransitionScreen.style.height = "100%";

    body.appendChild(pageTransitionScreen);

    for (let i = 0; i < strips; i++) {
      const stripEl = document.createElement("div");
      const stripWidth = 100 / strips; // 100 because the vw is 100 so 100 / strips give the width of each strip

      stripEl.style.height = "0";
      stripEl.style.position = "absolute";
      stripEl.style.width = `calc(${stripWidth}vw + 1px)`;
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
            body.removeChild(pageTransitionScreen);
          },
        });
      },
    });
  }

  return (
    <a
      className={className}
      onClick={() => pageTransition({ to, strips, stripColor })}
      aria-current={ariaCurrent}
    >
      {children}
    </a>
  );
};

export default PageTransition;
