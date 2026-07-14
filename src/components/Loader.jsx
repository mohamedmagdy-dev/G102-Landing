// G Logo
import logitechLogo from "../assets/glogo.webp";

// Gsap
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// React
import { useRef } from "react";

export default function Loader() {
  const loader = useRef(null);
  useGSAP(() => {
    gsap.to(loader.current, {
      duration: 0.9,
      rotate: 360,
      repeat: -1,
      ease: "power4.inOut",
    });
  });

  return (
    <div className="loader fixed z-40 bg-black w-screen h-screen flex justify-center items-center select-none">
      <img
        ref={loader}
        src={logitechLogo}
        alt="logitechLogo"
        className="w-30"
      />
    </div>
  );
}
