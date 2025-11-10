/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { motion } from "framer-motion";

export const Switch = ({ onClick }: { onClick: () => void }) => {
  const [isOn, setIsOn] = useState(false);

  const toggleSwitch = () => {
    setIsOn(!isOn);
    onClick();
  };

  const spring: any = {
    type: "spring",
    stiffness: 700,
    damping: 30,
  };

  const backgroundVariants = {
    on: { backgroundColor: "#10B981" },
    off: { backgroundColor: "#F3F4F6", border: "2px solid #10B981" },
  };

  const circleVariants = {
    on: { x: 28, scale: 1.25, backgroundColor: "#FFFFFF" },
    off: { x: 0, scale: 0.75, backgroundColor: "#10B981" },
  };

  return (
    <div className="flex justify-center items-center">
      <motion.div
        className="w-[55px] h-[32px] flex items-center rounded-full p-1 cursor-pointer"
        onClick={toggleSwitch}
        variants={backgroundVariants}
        initial={false}
        animate={isOn ? "on" : "off"}
        transition={spring}
      >
        <motion.div
          className="w-6 h-6 rounded-full shadow-md"
          transition={spring}
          variants={circleVariants}
          initial={false}
          animate={isOn ? "on" : "off"}
        />
      </motion.div>
    </div>
  );
};
