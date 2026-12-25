import Home from "./Home";

import "./index.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollToPlugin from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import { useState } from "react";
import MorphSVGPlugin from "gsap/MorphSVGPlugin";
import SplitText from "gsap/SplitText";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(
  ScrollTrigger,
  ScrollToPlugin,
  MorphSVGPlugin,
  ScrambleTextPlugin,
  SplitText,
  useGSAP,
);

export default function App() {
  const accentColors = [
    { name: "Red", value: "#EF4444" },
    { name: "Orange", value: "#F97316" },
    { name: "Amber", value: "#F59E0B" },
    { name: "Yellow", value: "#EAB308" },
    { name: "Lime", value: "#84CC16" },
    { name: "Green", value: "#22C55E" },
    { name: "Emerald", value: "#10B981" },
    { name: "Teal", value: "#14B8A6" },
    { name: "Cyan", value: "#06B6D4" },
    { name: "Sky", value: "#0EA5E9" },
    { name: "Indigo", value: "#6366F1" },
    { name: "Purple", value: "#A855F7" },
    { name: "Pink", value: "#EC4899" },
    { name: "Rose", value: "#F43F5E" },
    { name: "Slate", value: "#94A3B8" },
    { name: "Sand", value: "#CCCCAA" },
  ];

  const [color, setColor] = useState(
    localStorage.getItem("accentColor") ?? "#CCCCAA"
  );

  const setAccentColor = (color) => {
    localStorage.setItem("accentColor", color);
    setColor(color);
  };

  return (
    <Home
      color={color}
      accentColors={accentColors}
      setColor={setAccentColor}
    ></Home>
  );
}
