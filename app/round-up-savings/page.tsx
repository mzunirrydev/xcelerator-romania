"use client";
import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { GlowingBackground } from "../components/GlowingBackground";
import { twMerge } from "tailwind-merge";
import { GlassButton } from "../components/ui/GlassButton";

const wallpapers = [
  "/images/background-section-1.png",
  "/images/background-section-2.png",
  "/images/background-section-3.png",
  "/images/background-section-4.png",
  "/images/background-section-5.png",
  "/images/background-section-6.png",
  "/images/background-section-7.png",
];

const App = () => {
  const [section, setSection] = useState(0);

  const phoneContentControls = useAnimation();
  const backgroundControls = useAnimation();

  const handleButtonClick = () => {
    setSection((prev) => (prev < wallpapers.length ? prev + 1 : prev));
  };

  const handleButtonPrevClick = () => {
    setSection((prev) => (prev < wallpapers.length ? prev - 1 : prev));
  };

  useEffect(() => {
    backgroundControls.start({
      y: `-${section * 100}vh`,

      transition: { duration: 1, ease: "easeInOut" },
    });

    phoneContentControls.start({
      y: `-${section * 650}px`,
      transition: { duration: 1, ease: "easeInOut" },
    });
  }, [section, phoneContentControls, backgroundControls]);

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans bg-transparent text-white">
      <div className="fixed left-1/2 -translate-x-1/2 top-10">
        <h2 className="text-4xl font-bold">Round-up savings</h2>
      </div>
      {/* Contenido de fondo general */}
      <div>
        <motion.div
          animate={backgroundControls}
          className="absolute top-0 left-0 w-full"
        >
          <GlowingBackground>
            <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent text-center relative w-full" />
          </GlowingBackground>
          <GlowingBackground>
            <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent relative text-center w-full" />
          </GlowingBackground>
          <GlowingBackground>
            <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent relative text-center w-full" />
          </GlowingBackground>
          <GlowingBackground>
            <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent relative text-center w-full" />
          </GlowingBackground>
          <GlowingBackground>
            <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent relative text-center w-full" />
          </GlowingBackground>
          <GlowingBackground>
            <div className="h-screen flex flex-col justify-center items-center p-8 bg-transparent relative text-center w-full" />
          </GlowingBackground>
        </motion.div>

        {/* Contenedor del teléfono */}
        <motion.div className="fixed rounded-[40px] top-1/2 -translate-y-[260px] left-1/2 -translate-x-1/2 w-[230px] h-[480px] z-10 overflow-hidden border-8 border-black">
          {/* Contenedor animado dentro del teléfono */}
          <motion.div
            className="w-full h-[1000%] overflow-hidden"
            animate={phoneContentControls}
          >
            {/* Sección 1 */}
            <div className="relative w-full h-[480px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[0]})`,
                  backgroundPositionY: "40%",
                }}
              />
            </div>

            {/* Sección 2 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[1]})`,
                  backgroundPositionY: "110%",
                }}
              />
            </div>

            {/* Sección 3 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[2]})`,
                  backgroundPositionY: "105%",
                }}
              />
              {/* <Link
                className="absolute top-1/2 -translate-y-12 cursor-pointer z-10 w-[95%] h-[50px] rounded-xl bg-transparent"
                href="/trust"
                passHref
              >
                <p></p>
              </Link> */}
            </div>
            {/* Sección 4 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[3]})`,
                  backgroundPositionY: "105%",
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
            {/* Sección 3 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[4]})`,
                  backgroundPositionY: "105%",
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
            {/* Sección 3 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[5]})`,
                  backgroundPositionY: "105%",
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
            {/* Sección 3 */}
            <div className="relative w-full h-[650px] flex flex-col items-center justify-end">
              <div
                className="absolute inset-0 z-0 bg-contain bg-no-repeat bg-white"
                style={{
                  backgroundImage: `url(${wallpapers[6]})`,
                  backgroundPositionY: "105%",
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
      </div>
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[130px] flex justify-center flex-col items-center">
        {section >= wallpapers.length - 1 ? (
          <Link className="mb-3" href={"/xcelerator"}>
            <GlassButton
              width="w-[200px]"
              height="h-[40px]"
              rounded="rounded-3xl"
              roundedBorder="rounded-3xl"
              onClick={() => {}}
            >
              <div className="flex gap-5 size-full justify-center items-center">
                <span className="text-sm whitespace-nowrap font-bold">
                  End demo tour
                </span>
                <Image
                  src={"/images/arrow-right.png"}
                  width={20}
                  height={20}
                  alt=""
                  objectFit="contain"
                />
              </div>
            </GlassButton>
          </Link>
        ) : (
          <div className="flex gap-2 mb-3 justify-between ">
            <button
              className={twMerge(
                section === 0 ? "opacity-40" : "opacity-100",

                "size-[40px] rounded-full border-1 flex justify-center items-center cursor-pointer bg-[rgba(0,0,0,0.3)]"
              )}
              disabled={section === 0}
              onClick={handleButtonPrevClick}
            >
              <Image
                src={"/images/arrow-left.png"}
                width={20}
                height={20}
                alt=""
                objectFit="contain"
              />
            </button>
            <button
              className={twMerge(
                section >= wallpapers.length - 1 ? "opacity-40" : "opacity-100",
                "size-[40px] rounded-full border-1 flex justify-center cursor-pointer items-center bg-[rgba(0,0,0,0.3)]"
              )}
              disabled={section >= wallpapers.length - 1}
              onClick={handleButtonClick}
            >
              <Image
                src={"/images/arrow-right.png"}
                width={20}
                height={20}
                alt=""
                objectFit="contain"
              />
            </button>
          </div>
        )}

        <div className="w-full">
          <Link
            className="hover:opacity-[0.8]  border-2 cursor-pointer rounded-full w-full py-2 px-5 flex items-center justify-between"
            href={"/tour"}
          >
            <Image
              src={"/images/chevron-left.png"}
              width={30}
              height={30}
              alt="chevron-left"
            />

            <span className="text-lg  font-semibold">Back</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default App;
