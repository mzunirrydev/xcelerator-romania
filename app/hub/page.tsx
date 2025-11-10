/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { GlassButton } from "../components/ui/GlassButton";
import { GlowingBackground } from "../components/GlowingBackground";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { ButtonBackground } from "../components/ui/ButtonBackground";
import { DialogScroll } from "../components/DialogScroll";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { TailorMadeDialog } from "../components/TailorMadeDialog";
import { XceleratorDialog } from "../components/XceleratorDialog";
import { MetlifeDialog } from "../components/MetlifeDialog";
import { AgilityDialog } from "../components/AgilityDialog";

const animationVariants = {
  fromBottom: {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: 50, transition: { duration: 0.3 } },
  },
  fromRight: {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: 50, transition: { duration: 0.3 } },
  },
  fromLeft: {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
  },
  fromSoftBottom: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: 30, transition: { duration: 0.3 } },
  },
};

const optionVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.5 } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.3 } },
};

const buttons = [
  "How We Scale",
  "Tailor-made agility",
  "Agility Model",
  "Integration & technology",
  "Full business suite",
];

const Hub = () => {
  const router = useRouter();
  const controls = useAnimation();
  const optControls = useAnimation();

  const [openDialog, setOpenDialog] = useState(false);
  const [showButtons, setShowButtons] = useState(true);
  const [isOpenDialog, setIsOpenDialog] = useState({
    0: false,
    1: false,
    2: false,
    3: false,
    4: false,
  });

  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.5 });
  const [refOpts, inViewOpts] = useInView({
    triggerOnce: false,
    threshold: 0.5,
  });

  useEffect(() => {
    controls.start(inView ? "visible" : "exit");
    optControls.start(inViewOpts ? "visible" : "exit");
  }, [controls, inView, optControls, inViewOpts]);

  // ✅ Abre el diálogo correspondiente al botón clickeado
  const handleOpenDialog = (index: number) => {
    setShowButtons(false);
    setOpenDialog(true);
    setIsOpenDialog({
      0: false,
      1: false,
      2: false,
      3: false,
      4: false,
      [index]: true, // solo este true
    });
  };

  // ✅ Cierra el diálogo y reinicia el estado
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setIsOpenDialog({
      0: false,
      1: false,
      2: false,
      3: false,
      4: false,
    });
    setShowButtons(true);
  };

  return (
    <div className="h-screen w-full overflow-hidden">
      <main className="flex justify-center items-center h-full">
        <GlowingBackground>
          <div className="flex flex-col min-h-11/12 justify-around items-center">
            <div>
              <h3 className="text-white text-center text-3xl md:text-5xl font-light tracking-tight drop-shadow-lg">
                It’s not about products,
              </h3>
              <h3 className="text-white text-center text-3xl md:text-5xl font-light tracking-tight drop-shadow-lg">
                it’s about <span className="font-bold">value.</span>
              </h3>
            </div>

            {/* BOTONES */}
            <AnimatePresence onExitComplete={() => setOpenDialog(true)}>
              {showButtons && (
                <div ref={ref} className="grid grid-cols-2 gap-5">
                  {buttons.map((button, index) => {
                    let variants: any = animationVariants.fromBottom;
                    if (index === 1) variants = animationVariants.fromRight;
                    if (index === 2) variants = animationVariants.fromLeft;
                    if (index === 4)
                      variants = animationVariants.fromSoftBottom;

                    // detectar si es el último botón
                    const isLast = index === buttons.length - 1;

                    return (
                      <motion.div
                        key={button}
                        initial="hidden"
                        animate={controls}
                        variants={variants}
                        exit="exit"
                        className={
                          isLast ? "col-span-2 justify-self-center" : ""
                        }
                      >
                        <GlassButton
                          width="w-[305px]"
                          height="h-[120px]"
                          rounded="rounded-[30px]"
                          roundedBorder="rounded-[32px]"
                          onClick={() => handleOpenDialog(index)}
                        >
                          <span className="text-md">{button}</span>
                        </GlassButton>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </AnimatePresence>

            {/* MODAL */}
            <AnimatePresence onExitComplete={() => setShowButtons(true)}>
              {openDialog && (
                <motion.div
                  className="size-screen relative"
                  key="dialog"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.3 },
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  {Object.entries(isOpenDialog).map(([key, value]) => {
                    if (!value) return null;

                    switch (Number(key)) {
                      case 0:
                        return (
                          <DialogScroll key={key} onClick={handleCloseDialog} />
                        );
                      case 1:
                        return (
                          <TailorMadeDialog
                            key={key}
                            onClick={handleCloseDialog}
                          />
                        );
                      case 2:
                        return (
                          <AgilityDialog
                            key={key}
                            onClick={handleCloseDialog}
                          />
                        );
                      case 3:
                        return (
                          <XceleratorDialog
                            key={key}
                            onClick={handleCloseDialog}
                          />
                        );
                      case 4:
                        return (
                          <MetlifeDialog
                            key={key}
                            onClick={handleCloseDialog}
                          />
                        );
                      default:
                        return null;
                    }
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            {/* BOTONES INFERIORES */}
            <AnimatePresence>
              {showButtons && (
                <div ref={refOpts}>
                  <motion.div
                    className="flex gap-3 items-center"
                    initial="hidden"
                    animate={optControls}
                    exit="exit"
                    variants={optionVariant}
                  >
                    <GlassButton
                      width="w-auto"
                      height="w-auto"
                      rounded="rounded-full"
                      roundedBorder="rounded-full"
                      onClick={() => router.push("/success-cases")}
                    >
                      <span className="text-sm">See success story</span>
                    </GlassButton>
                    <ButtonBackground
                      onClick={() => router.push("/tour")}
                      className="rounded-full text-sm px-5 py-0 h-[55px] border-2 border-[hsla(var(--green))] font-normal flex justify-between"
                    >
                      Start demo tour
                      <Image
                        src={"/images/chevron-right.png"}
                        width={20}
                        height={20}
                        alt="chevron-right"
                        className="ml-4"
                      />
                    </ButtonBackground>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </GlowingBackground>
      </main>
    </div>
  );
};

export default Hub;
