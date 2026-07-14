import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { GSDevTools } from "gsap/GSDevTools";
gsap.registerPlugin(
  ScrollTrigger,
  useGSAP,
  ScrollSmoother,
  SplitText,
  ScrollTrigger,
  GSDevTools,
);
