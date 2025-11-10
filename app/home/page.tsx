/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect } from "react";
import { motion, useAnimation, Variants, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { BackgroundVideo } from "../components/BackgroundVideo";
import HomeData from "@/app/routes/home.json";
import { PrimaryButton } from "../components/ui/PrimaryButton";

const Section = ({
  title,
  description,
  animationVariants,
  id,
}: {
  title: string;
  description: any;
  animationVariants: Variants;
  id: string | number;
}) => {
  console.log("id: ", id);
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("exit");
    }
  }, [controls, inView]);

  return (
    // Cambia la altura del contenedor a 200vh para permitir un efecto de "frenado"
    <div
      ref={ref}
      className={`relative ${
        id === 0 ? "h-[50vh]" : "h-[200vh]"
      } flex items-start justify-center`}
    >
      <motion.div
        initial="hidden"
        animate={controls}
        variants={animationVariants}
        className="text-center p-8 backdrop-blur-sm rounded-xl sticky top-1/2 -translate-y-1/2"
      >
        <h2 className="text-white  text-4xl md:text-4xl lg:text-5xl font-normal tracking-tight drop-shadow-lg">
          {title}
        </h2>
        <h2 className="mt-10 text-white text-4xl md:text-4xl lg:text-5xl font-normal opacity-80 max-w-2xl mx-auto">
          {description}
        </h2>
      </motion.div>
    </div>
  );
};

const animationVariants = {
  // Sección 1: La animación predeterminada de "fade in" y "scale".
  default: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.0, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.5, ease: "easeIn" },
    },
  },

  // Sección 2: Animación de entrada "de abajo a grande" y salida "fade out".
  fromBottom: {
    hidden: { opacity: 0, y: "100%" },
    visible: {
      opacity: 1,
      y: "0%",
      transition: {
        opacity: { duration: 1 },
        y: { duration: 1 },
      },
    },
    exit: { opacity: 0, y: "100%", transition: { duration: 1 } },
  },

  fromBottomScale: {
    hidden: { opacity: 0, y: "100%", scale: 1.5 },
    visible: {
      opacity: 1,
      y: "0%",
      scale: 1,
      transition: {
        scale: { duration: 1 },
        opacity: { duration: 1 },
        y: { duration: 1 },
      },
    },
    exit: { opacity: 0, scale: 1.5, y: "100%", transition: { duration: 1 } },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        opacity: { duration: 1 },
      },
    },
    // exit: { opacity: 0, transition: { duration: 1 } },
  },

  // Ejemplo para una tercera sección: Animación de "fade in" desde la derecha.
  fromRight: {
    hidden: { opacity: 0, x: "100%" },
    visible: {
      opacity: 1,
      x: "0%",
      transition: { duration: 1.0, ease: "easeOut" },
    },
    exit: { opacity: 0, x: "-100%", transition: { duration: 0.5 } },
  },
};

const Home = () => {
  return (
    <div className="h-screen overflow-y-scroll overflow-x-hidden font-sans text-white">
      <BackgroundVideo />
      <AnimatePresence>
        {HomeData.map(({ section }, index) => {
          let variants: any = animationVariants.default;
          if (index === 1) {
            variants = animationVariants.fromBottom;
          } else if (index === 2) {
            variants = animationVariants.fromBottomScale;
          } else if (index === 3) {
            variants = animationVariants.fromBottom;
          } else if (index === 4) {
            variants = animationVariants.fadeIn;
          }

          if (section.componentName === "primary-button") {
            return <PrimaryButton key={section.id} cta={section.cta} />;
          }

          return (
            <Section
              id={index}
              key={index}
              title={section.title}
              description={section.description}
              animationVariants={variants}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default Home;
