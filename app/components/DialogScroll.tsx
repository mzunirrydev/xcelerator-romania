import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import { GlassButton } from "./ui/GlassButton";
import Image from "next/image";
import { GlowingBackground } from "./GlowingBackground";
import Link from "next/link";

interface DialogScrollProps extends PropsWithChildren {
  onClick: () => void;
}

export const DialogScroll = ({ onClick }: DialogScrollProps) => {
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
              How We <span className="text-[#0387D6]">Scale</span>
            </h2>
            <h4 className="text-2xl">
              Continuous innovation that translates into real growth
            </h4>
          </div>
          <div>
            <p className="text-xl font-bold">
              We innovate across the full value chain and improve with <br />{" "}
              each iteration, always working closely with our partners.
            </p>
          </div>
          <div className="relative w-auto">
            {/* CENTER IMAGE */}

            <Image
              src="/images/scale.png"
              width={250}
              height={250}
              alt="scale"
            />
            {/* LEFT */}
            <Image
              src={"/images/full-value-text.png"}
              width={1000}
              height={1000}
              alt="chevron-left"
              className="absolute top-[5em] right-[12em] w-[600px] object-cover"
            />
            <Image
              src={"/images/smart-every-text.png"}
              width={1000}
              height={1000}
              alt="chevron-left"
              className="absolute top-[13em] right-[10em] w-[600px] object-cover"
            />
            {/* RIGHT */}
            <Image
              src={"/images/co-creation-text.png"}
              width={1000}
              height={1000}
              alt="chevron-left"
              className="absolute top-[2em] left-[11em] w-[600px] object-cover"
            />
            <Image
              src={"/images/speed-to-text.png"}
              width={1000}
              height={1000}
              alt="chevron-left"
              className="absolute top-[8em] left-[12em] w-[600px] object-cover"
            />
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
