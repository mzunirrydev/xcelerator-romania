import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import { GlowingBackground } from "./GlowingBackground";

interface TailorMadeProps extends PropsWithChildren {
  onClick: () => void;
}

export const TailorMadeDialog = ({ onClick }: TailorMadeProps) => {
  return (
    <div
      className={twMerge(
        "p-[2px] transition-all top-1/2 -translate-1/2 left-1/2 fixed duration-800 h-[100vh] w-[100vw] bg-black z-20"
      )}
    >
      <GlowingBackground>
        <div
          className={twMerge(
            "relative size-full flex flex-col justify-between items-center p-5 px-9 box-border  text-white no-underline text-center text-xl font-light  overflow-auto transition-all duration-800 z-10 w-full h-full"
          )}
        >
          <div>
            <h2 className="text-7xl font-bold">
              Tailor made <span className="text-[#98D02E]">agility</span>
            </h2>
            <h4 className="text-2xl">Speed with structure and clarity.</h4>
          </div>
          <div>
            <p className="text-xl font-bold">
              We operate as a specialized unit that adapts to each partner’s
              rhythm. We co-create <br />
              solutions, accelerate decision-making, and leverage data to
              maintain alignment.
            </p>
          </div>
          <div className="flex flex-col justify-center items-center">
            <div className="flex justify-center gap-10">
              <div className="flex justify-around items-center flex-col size-[180px] ">
                <Image
                  src={"/images/hands-helping.png"}
                  width={70}
                  height={70}
                  objectFit="contain"
                  className="object-contain"
                  alt=""
                />
                <h3 className="text-[16px] font-bold">
                  Autonomous and specialized business unit
                </h3>
              </div>
              <div className="flex justify-around items-center flex-col size-[180px] ">
                <Image
                  src={"/images/hand-shake.png"}
                  width={70}
                  height={70}
                  objectFit="contain"
                  alt=""
                />
                <h3 className="text-[16px] font-bold">
                  Agile governance for fast decisions
                </h3>
              </div>
              <div className="flex justify-around items-center flex-col size-[180px] ">
                <Image
                  src={"/images/employees.png"}
                  width={70}
                  height={70}
                  objectFit="contain"
                  alt=""
                />
                <h3 className="text-[16px] font-bold">
                  Co-creation with our partners
                </h3>
              </div>
            </div>
            <div className="flex justify-center gap-10">
              <div className="flex justify-around items-center flex-col size-[180px] ">
                <Image
                  src={"/images/chart-up.png"}
                  width={70}
                  height={70}
                  objectFit="contain"
                  alt=""
                />
                <h3 className="text-[16px] font-bold">
                  Regional innovation and scaling
                </h3>
              </div>
              <div className="flex justify-around items-center flex-col size-[180px] ">
                <Image
                  src={"/images/files.png"}
                  width={70}
                  height={70}
                  objectFit="contain"
                  alt=""
                />
                <h3 className="text-[16px] font-bold">
                  Data & Analytics-based decision making
                </h3>
              </div>
            </div>
          </div>
          <div>
            <button
              className="hover:opacity-[0.8]  border-2 cursor-pointer rounded-full w-[200px] py-2 px-5 flex items-center justify-between"
              onClick={onClick}
            >
              <Image
                src={"/images/chevron-left.png"}
                width={30}
                height={30}
                alt="chevron-left"
              />

              <span className="text-lg font-semibold">Back to HUB</span>
            </button>
          </div>
        </div>
      </GlowingBackground>
    </div>
  );
};
