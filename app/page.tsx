"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useAnimation,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  Variants,
} from "motion/react";
import { ReactNode, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { PrimaryButton } from "@/components/PrimaryButton";

const Section = ({
  animationVariants,
  children,
}: {
  animationVariants: Variants;
  children: ReactNode;
}) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.4,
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
      className={`relative h-[200vh] flex items-center justify-center`}
    >
      <motion.div
        initial="hidden"
        animate={controls}
        variants={animationVariants}
        className="text-center p-8 backdrop-blur-sm rounded-xl sticky top-1/2 -translate-y-1/2"
      >
        {children}
      </motion.div>
    </div>
  );
};

const Home = () => {
  const { scrollYProgress } = useScroll();

  const mouseOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const mouseY = useTransform(scrollYProgress, [0, 0.1], [0, -100]);

  const logoY = useTransform(
    scrollYProgress,
    [0, 0.15, 0.17],
    ["0vh", "0vh", "-40vh"]
  );
  const logoOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const logoScale = useTransform(scrollYProgress, [0.15, 0.2], [1.5, 1]);

  const kpiY = useTransform(
    scrollYProgress,
    [0, 0.17, 0.2],
    ["0vh", "0vh", "-40vh"]
  );
  const kpiOpacity = useTransform(scrollYProgress, [0.17, 0.2], [0, 1]);

  const [customers, setCustomers] = useState(0);
  const [transactions, setTransactions] = useState(0);

  // 🔢 Animar los números cuando aparece la sección
  useEffect(() => {
    let hasAnimated = false; // para que solo se ejecute una vez

    const unsubscribe = kpiOpacity.on("change", (latest) => {
      if (latest > 0.8 && !hasAnimated) {
        hasAnimated = true;

        // Animar clientes
        const controls1 = animate(0, 3500000, {
          duration: 3,
          ease: "easeOut",
          onUpdate: (v) => setCustomers(Math.floor(v)),
        });

        // Animar transacciones
        const controls2 = animate(0, 12000000, {
          duration: 3,
          ease: "easeOut",
          onUpdate: (v) => setTransactions(Math.floor(v)),
        });

        return () => {
          controls1.stop();
          controls2.stop();
        };
      }
    });

    return () => unsubscribe();
  }, [kpiOpacity]);
  return (
    <div className="relative min-h-[200vh]">
      <BackgroundVideo />
      {/* Mouse scroll indicator */}
      <motion.div
        style={{ opacity: mouseOpacity, y: mouseY }}
        className="h-screen flex justify-center items-end pb-10"
      >
        <Image
          src="/images/mouse-scroll.png"
          width={80}
          height={80}
          alt="Scroll indicator"
          className="animate-bounce"
        />
      </motion.div>

      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: logoY, opacity: logoOpacity, scale: logoScale }}
        >
          <Image
            src="/images/logo-romania.png"
            width={400}
            height={400}
            alt="Logo"
            className="object-contain"
          />
        </motion.div>
      </div>

      <Section
        animationVariants={{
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
        }}
      >
        <h2 className="text-white  text-4xl md:text-4xl lg:text-5xl font-normal tracking-tight drop-shadow-lg">
          They said it would take years.
        </h2>
        <h2 className="mt-10 text-white text-4xl md:text-4xl lg:text-5xl font-normal opacity-80 max-w-2xl mx-auto">
          Integrating insurance into the heart of banking.
        </h2>
        <motion.div
          style={{ y: kpiY, opacity: kpiOpacity }}
          className="flex items-end justify-between size-full absolute -bottom-[30em]"
        >
          <h2 className="text-white  text-4xl md:text-4xl lg:text-3xl font-normal tracking-tight drop-shadow-lg flex flex-col text-left">
            <span className="font-bold">{customers.toLocaleString()}</span>
            Impacted customers
          </h2>
          <h2 className="text-white  text-4xl md:text-4xl lg:text-3xl font-normal tracking-tight drop-shadow-lg flex flex-col text-left">
            <span className="font-bold">{transactions.toLocaleString()}</span>
            Protected transactions
          </h2>
        </motion.div>
      </Section>

      <Section
        animationVariants={{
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
          exit: {
            opacity: 0,
            scale: 1.5,
            y: "100%",
            transition: { duration: 1 },
          },
        }}
      >
        <h2 className="text-white  text-4xl md:text-4xl lg:text-5xl font-normal tracking-tight drop-shadow-lg">
          They were right...
        </h2>
      </Section>

      <Section
        animationVariants={{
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
        }}
      >
        <h2 className="text-white  text-4xl md:text-4xl lg:text-5xl font-normal tracking-tight drop-shadow-lg">
          Until we
        </h2>
        <h2 className="animated-gradient-text">made it possible</h2>
      </Section>

      <Section
        animationVariants={{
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
          exit: {
            opacity: 0,
            scale: 1.5,
            y: "100%",
            transition: { duration: 1 },
          },
        }}
      >
        <h2 className="gradient-text">
          155 years of global trust. With the agility of <br />
          a fintech. Transforming every transaction into <br /> loyalty. Every
          product into revenue. <br /> <br /> In weeks, not years.
        </h2>
      </Section>
      <Section
        animationVariants={{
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
          exit: {
            opacity: 0,
            scale: 1.5,
            y: "100%",
            transition: { duration: 1 },
          },
        }}
      >
        <div className="relative flex justify-center items-center">
          <video
            autoPlay={true}
            controls
            className="object-contain w-[800px]"
            src={"/video/xcelerator.mp4"}
          />
        </div>
      </Section>

      <PrimaryButton cta={{ url: "/hub" }} />
    </div>
  );
};

export default Home;
