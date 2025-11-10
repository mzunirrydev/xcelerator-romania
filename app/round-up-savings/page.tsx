"use client";
import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Switch } from "@/components/ui/Switch";
import Link from "next/link";
import { GlowingBackground } from "../components/GlowingBackground";
import { Box } from "../components/ui/Box";

const wallpapers = [
  "/images/background-section-1.png",
  "/images/background-section-2.png",
  "/images/background-section-3.png",
];

const App = () => {
  const [section, setSection] = useState(0);
  const [active, setActive] = useState(false);
  console.log("active: ", active);

  const phoneContentControls = useAnimation();
  const backgroundControls = useAnimation();
  const phoneControls = useAnimation();

  const handleButtonClick = () => {
    setSection((prev) => (prev < 2 ? prev + 1 : prev));
  };

  const handleSwitchToggle = () => {
    setActive(!active);
  };

  useEffect(() => {
    if (section === 1) {
      phoneControls.start({
        x: "-100%",

        transition: { duration: 1, ease: "easeInOut" },
      });
    }
    if (section === 2) {
      phoneControls.start({
        x: "100%",

        transition: { duration: 1, ease: "easeInOut" },
      });
    }

    backgroundControls.start({
      y: `-${section * 100}vh`,

      transition: { duration: 1, ease: "easeInOut" },
    });

    phoneContentControls.start({
      y: `-${section * 650}px`,
      transition: { duration: 1, ease: "easeInOut" },
    });
  }, [section, phoneContentControls, backgroundControls, phoneControls]);

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans bg-transparent text-white">
      {/* Contenido de fondo general */}
      <GlowingBackground>
        <motion.div
          animate={backgroundControls}
          className="absolute top-0 left-0 w-full"
        >
          <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent text-center relative w-full">
            <div className="text-white font-extrabold mb-4 absolute left-[25%] -translate-x-1/2 top-[65%] -translate-y-1/2">
              <Box
                height="h-auto"
                rounded="rounded-full"
                roundedBorder="rounded-full"
                width="w-auto"
              >
                <h3 className="text-md">Un clic para proteger tu compra.</h3>
              </Box>
            </div>
          </div>
          <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent relative text-center w-full">
            <div className="text-white font-extrabold mb-4 absolute left-[60%] -translate-x-1/2 top-1/2 -translate-y-1/2">
              <Box
                height="h-auto"
                rounded="rounded-full"
                roundedBorder="rounded-full"
                width="w-auto"
              >
                <h3 className="text-md">
                  Tu crédito protegido en un instante.
                </h3>
              </Box>
            </div>
          </div>
          <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent relative text-center w-full">
            <div className="text-white font-extrabold mb-4 absolute left-[40%] -translate-x-1/2 top-1/2 -translate-y-1/2">
              <Box
                height="h-auto"
                rounded="rounded-full"
                roundedBorder="rounded-full"
                width="w-auto"
              >
                <h3 className="text-md">Cero trámites, cero fricción.</h3>
              </Box>
            </div>
          </div>
        </motion.div>

        {/* Contenedor del teléfono */}
        <motion.div
          animate={phoneControls}
          className="fixed rounded-[40px] top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[300px] h-[650px] z-10 overflow-hidden border-8 border-black"
        >
          {/* Contenedor animado dentro del teléfono */}
          <motion.div
            className="w-full h-[400%] overflow-hidden"
            animate={phoneContentControls}
          >
            {/* Sección 1 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[0]})`,
                  backgroundPositionY: "40%",
                }}
              />
              <button
                onClick={handleButtonClick}
                className="absolute top-[500px] -translate-y-10 z-10 w-[95%] rounded-xl bg-[#6CAF8C] pb-2 text-left transition-all duration-300 text-white font-bold flex flex-col justify-center gap-3"
              >
                <div className="bg-[#035E8D] h-full w-full rounded-xl p-4">
                  ¿Deseas ahorrar y proteger a tu familia?
                  <p className="font-normal text-sm">
                    Desde $30 USD al mes, sin fricción.
                  </p>
                </div>
              </button>
            </div>

            {/* Sección 2 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[1]})`,
                  backgroundPositionY: "40%",
                }}
              />
              <div className="absolute top-[276px] -translate-y-5 z-10 w-full left-[90px]  rounded-xl  pb-2 text-left transition-all duration-300 text-white font-bold flex flex-col justify-center gap-3">
                <Switch onClick={handleSwitchToggle} />
              </div>
              <button
                onClick={handleButtonClick}
                disabled={!active}
                className={`${
                  active ? "bg-[#6CAF8C]" : "bg-gray-400"
                } absolute top-[560px] -translate-y-10 cursor-pointer z-10 w-[90%] rounded-2xl p-2 text-left transition-all duration-300 text-white font-bold flex items-center justify-center `}
              >
                Continuar
              </button>
            </div>

            {/* Sección 3 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[2]})`,
                  backgroundPositionY: "40%",
                }}
              />
              <Link
                className="absolute top-1/2 -translate-y-12 cursor-pointer z-10 w-[95%] h-[50px] rounded-xl bg-transparent"
                href="/trust"
                passHref
              >
                <p></p>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </GlowingBackground>
    </div>
  );
};

export default App;
