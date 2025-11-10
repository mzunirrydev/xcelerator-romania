"use client";

import { AnimatePresence, motion } from "motion/react";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ButtonBackground } from "../components/ui/ButtonBackground";
const scenes = [
  {
    id: 1,
    content: (
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <Image
          src="/images/logo.png"
          alt="Scene 1"
          className="rounded-2xl shadow-lg mt-4"
          width={500}
          height={500}
        />
      </div>
    ),
  },
  {
    id: 2,
    content: (
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <Image
          src="/images/logo.png"
          alt="Scene 1"
          className="rounded-2xl shadow-lg mt-4 fixed top-10"
          width={250}
          height={250}
        />
        <h2 className="text-6xl">It’s not about products.</h2>
      </div>
    ),
  },
  {
    id: 3,
    content: (
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <Image
          src="/images/logo.png"
          alt="Scene 1"
          className="rounded-2xl shadow-lg mt-4 fixed top-10"
          width={250}
          height={250}
        />
        <h2 className="text-6xl">
          We create ecosystems of <br /> financial trust.
        </h2>
      </div>
    ),
  },
  {
    id: 4,
    content: (
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <Image
          src="/images/logo.png"
          alt="Scene 1"
          className="rounded-2xl shadow-lg mt-4 fixed top-10"
          width={200}
          height={200}
        />
        <h2 className="text-6xl">
          Where every transaction is a <br /> promise{" "}
          <span className="animated-gradient-text text-6xl!">fulfilled.</span>
        </h2>
      </div>
    ),
  },
  {
    id: 5,
    content: (
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <Image
          src="/images/logo.png"
          alt="Scene 1"
          className="rounded-2xl shadow-lg mt-4 fixed top-10"
          width={200}
          height={200}
        />
        <h2></h2>
      </div>
    ),
  },
];

const App = () => {
  const [index, setIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  console.log("isOpen: ", isOpen);

  useEffect(() => {
    if (index < scenes.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 4000); // cambia cada 4 segundos
      return () => clearTimeout(timer);
    } else {
      // cuando llega al último, marca como terminado
      setIsFinished(true);
    }
  }, [index]);

  const variants = {
    enter: { opacity: 0, y: 50, scale: 0.98 },
    center: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -50, scale: 0.98 },
  };

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#0C0C0C]">
      <AnimatePresence mode="wait">
        {!isFinished && (
          <motion.div
            key={scenes[index].id}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute w-full h-full flex items-center justify-center p-6"
          >
            {scenes[index].content}
          </motion.div>
        )}
      </AnimatePresence>

      {isFinished ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute flex items-center justify-center gap-20 text-center size-full flex-col"
        >
          <Image
            src="/images/logo.png"
            alt="Scene 1"
            className="rounded-2xl shadow-lg mt-4 fixed top-10"
            width={200}
            height={200}
          />
          <h2 className="text-6xl">
            Where every transaction is a <br /> promise{" "}
            <span className="animated-gradient-text text-6xl!">fulfilled.</span>
          </h2>
          <h2 className="text-6xl">
            Where every <br /> transaction{" "}
            <span className="animated-gradient-text text-6xl!">protects.</span>
          </h2>
          <ButtonBackground
            className="rounded-full px-9 py-0 h-[55px] border-2 border-[hsla(var(--green))] font-normal text-lg"
            onClick={() => setIsOpen(true)}
          >
            Are you ready to protect your customers’ future with us?
          </ButtonBackground>
        </motion.div>
      ) : null}
      {isOpen ? (
        <div className="p-0.5 absolute z-10  bg-gradient-to-l from-[#60AB76CC] to-[#003A5FCC] size-1/2 rounded-4xl">
          <div className="bg-[#0C0C0C] text-white size-full flex justify-center items-center rounded-4xl">
            <h2 className="text-4xl">See you soon...</h2>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default App;
