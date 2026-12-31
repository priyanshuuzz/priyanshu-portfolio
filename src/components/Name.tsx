// Reduced, server-visible adaptation of React Bits BlurText (TS-CSS).
// Copyright David Haz. See public/react-bits-license.txt.
import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function Name() {
  const [enter, setEnter] = useState(false);
  useEffect(() => {
    setEnter(window.matchMedia("(prefers-reduced-motion: no-preference)").matches);
  }, []);
  return (
    <h1 className="name">
      {["Priyanshu", "Ojha"].map((word, i) => (
        <motion.span key={word} initial={false}
          animate={enter ? { y: [8,0], filter: ["blur(3px)","blur(0px)"], opacity:[.82,1] } : {}}
          transition={{ delay: i * .06, duration:.48, ease:[.22,1,.36,1] }}>
          {word}{i === 0 ? " " : <span aria-hidden="true" className="accent">.</span>}
        </motion.span>
      ))}
    </h1>
  );
}
