import React from "react";
import "./index.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";

function ColorPicker(props) {
  const { accentColors, setColor } = props;

  const [open, setOpen] = useState(false);
  const logoMotion = useRef();

  const { contextSafe } = useGSAP(() => {
    logoMotion.current = gsap
      .timeline()
      .to(
        "#Dropper",
        {
          duration: 0.4,
          morphSVG: "M3 4 L24 4",
          stroke: "#FFF",
          rotate: 45,
          strokeWidth: "2.3",
          ease: "power1.inOut",
        },
        0
      )
      .to(
        "#lowerHamburgerLine1",
        {
          duration: 0.4,
          opacity: 1,
          morphSVG: "M3 20 L24 20",

          rotate: -45,
          strokeWidth: "2.3",
          ease: "power1.inOut",
        },
        0
      );

    const items = gsap.utils.toArray(".circleColors");

    items.forEach((item, index) => {
      const radius = 75; // Adjust as needed
      const angle = (index / items.length) * Math.PI * 1;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);

      let hover = gsap.timeline({ defaults: { duration: 0.1 } });
      hover.to(item, { opacity: 1, scale: 1, zIndex:20 });
      hover.to(item, { rotation: -60, scale: 1.25, zIndex:100, boxShadow:"1px 2px 5px" });
      hover.reversed(true);
      item.anim = hover;
      item.addEventListener("mouseenter", toggleGrow);
      item.addEventListener("mouseleave", toggleGrow);

      logoMotion.current
        .fromTo(
          item,
          { x: x, y: y, autoAlpha: 0, scale: 0 },
          {
            scale: 1,
            x: x,
            y: y,
            autoAlpha: 1,
            duration: 0.4,
            ease: "power1.inOut",
          },
          0.2
        )
        .reverse();
    });
  }, []);
  function toggleGrow() {
    this.anim.reversed(!this.anim.reversed());
  }
  const togglePicker = contextSafe(() => {
    const opening = logoMotion.current.reversed();
    logoMotion.current.reversed(!opening);
    setOpen(opening);
  });

  return (
    <div className="gsapContainer absolute top-7 right-6 rounded-xl flex flex-col z-20">
      <button
        type="button"
        onClick={togglePicker}
        title="Change Accent Color"
        aria-label="Change the accent color of the website"
        aria-expanded={open}
        aria-controls="colorDropdown"
        className="transition cursor-pointer h-8 w-8"
      >
        <span className="flex justify-center items-center h-full w-full">
          <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8"
            fill="#FFF"
          >
            <path
              id="Dropper"
              d="M20.71 5.63l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-3.12 3.12-1.93-1.91-1.41 1.41 1.42 1.42L3 16.25V21h4.75l8.92-8.92 1.42 1.42 1.41-1.41-1.92-1.92 3.12-3.12c.4-.4.4-1.03.01-1.42zM6.92 19L5 17.08l8.06-8.06 1.92 1.92L6.92 19z"
            />
          </svg>
          <span className="absolute">
            <svg
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
              id="lowerHamburger1"
            >
              <path
                className="opacity-0"
                id="lowerHamburgerLine1"
                d="M1 20 L23 20"
                stroke="#FFF"
              />
            </svg>
          </span>
        </span>
      </button>
      <div
        id="colorDropdown"
        className="rotationCircle absolute top-7 right-6 rotate-60"
      >
        {accentColors?.map(({ name, value }) => (
          <button
            type="button"
            key={`select-${value}`}
            title={name}
            aria-label={`${name} accent color`}
            onClick={() => {
              setColor(value);
              togglePicker();
            }}
            className="circleColors w-6 h-6 absolute rounded cursor-pointer"
            style={{ backgroundColor: value }}
          ></button>
        ))}
      </div>
    </div>
  );
}

export default ColorPicker;
