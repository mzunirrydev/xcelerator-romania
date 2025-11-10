import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import { GlowingBackground } from "./GlowingBackground";

interface AgilityProps extends PropsWithChildren {
  onClick: () => void;
}

export const AgilityDialog = ({ onClick }: AgilityProps) => {
  return (
    <div
      className={twMerge(
        "p-[2px] transition-all top-1/2 -translate-1/2 left-1/2 fixed bg-black duration-800 h-[100vh] w-[100vw] z-20"
      )}
      style={{
        backgroundImage: "url('/images/world-bg.png')",
        backgroundPosition: "center",
        backgroundSize: "100%",
      }}
    >
      <GlowingBackground>
        <div
          className={twMerge(
            "relative size-full flex flex-col justify-between items-center p-5 px-9 box-border  text-white no-underline text-center text-xl font-light  overflow-auto transition-all duration-800 z-10 w-full h-full"
          )}
        >
          <div>
            <h2 className="text-7xl text-left font-bold w-10/12">
              Focusing on a{" "}
              <span className="text-[#0387D6]">single integration </span> for
              the entire region
            </h2>
            <h4 className="text-2xl text-left">
              A single architecture that scales regionally.
            </h4>
          </div>

          <div className="flex flex-col justify-center items-start w-full gap-15">
            <div className="flex justify-start text-left w-1/2 gap-10">
              <p className="text-2xl font-bold">
                Transforming the insurance industry with{" "}
                <span className="text-[#98D02E]">
                  {" "}
                  Innovative, agile and simple{" "}
                </span>{" "}
                solutions.
              </p>
            </div>
            <div className="flex justify-start text-left w-1/2 gap-10">
              <p className="text-2xl font-bold">
                E2E digital experiences for partners and customers and{" "}
                <span className="text-[#98D02E]">
                  {" "}
                  the most secure and advanced technology.{" "}
                </span>
              </p>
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
