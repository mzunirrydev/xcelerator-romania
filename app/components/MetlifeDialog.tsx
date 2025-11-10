import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import { GlowingBackground } from "./GlowingBackground";
import { GlassButton } from "./ui/GlassButton";

interface MetlifeProps extends PropsWithChildren {
  onClick: () => void;
}

export const MetlifeDialog = ({ onClick }: MetlifeProps) => {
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
          <div className="w-3/4">
            <h2 className="text-7xl font-bold">
              MetLife Xcelerator 1 platform - Full business suite
            </h2>
            <h4 className="text-2xl">
              Everything needed to operate digitally, in one place.
            </h4>
          </div>
          <div className="w-1/2">
            <p className="text-xl font-bold">
              Xcelerator is not just another system. It is a complete platform
              supporting operations, distribution, service, and analytics.
            </p>
          </div>
          <div className="flex flex-col justify-center items-center gap-10 w-full">
            <div className="flex justify-center items-center gap-x-60  w-full">
              <div className="flex justify-center items-center flex-col w-[160px] h-[130px] ">
                <GlassButton
                  width="w-[350px]"
                  height="h-[140px]"
                  rounded="rounded-[30px]"
                  roundedBorder="rounded-[32px]"
                  onClick={() => {}}
                >
                  <div className="flex flex-col size-full justify-between">
                    <h2 className="font-bold">Operation & Backend</h2>
                    <h4 className="text-sm">
                      Policy admin system, billing, CRM, claims management,
                      AI-based automation
                    </h4>
                  </div>
                </GlassButton>
              </div>
              <div className="flex justify-center  items-center flex-col size-[160px] ">
                <GlassButton
                  width="w-[350px]"
                  height="h-[140px]"
                  rounded="rounded-[30px]"
                  roundedBorder="rounded-[32px]"
                  onClick={() => {}}
                >
                  <div className="flex flex-col">
                    <h2 className="font-bold">Distribution & Engagement</h2>
                    <h4 className="text-sm">
                      Microsites, sales tools, customer servicing chatbots
                    </h4>
                  </div>
                </GlassButton>
              </div>
              <div className="flex justify-center  items-center flex-col size-[160px] ">
                <GlassButton
                  width="w-[350px]"
                  height="h-[140px]"
                  rounded="rounded-[30px]"
                  roundedBorder="rounded-[32px]"
                  onClick={() => {}}
                >
                  <div className="flex flex-col">
                    <h2 className="font-bold">Data & Integrations</h2>
                    <h4 className="text-sm">
                      data service layer, API distribution and connectivity, BI
                      & data models
                    </h4>
                  </div>
                </GlassButton>
              </div>
            </div>
            <div className="flex justify-center gap-10">
              <h4 className="text-lg">And many more...</h4>
            </div>
            <div className="flex justify-center gap-10">
              <h3 className="font-bold text-2xl">
                A platform ready to operate end-to-end{" "}
                <span className="text-[#98D02E]">digital business.</span>
              </h3>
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

              <span className="text-lg  font-semibold">Back to HUB</span>
            </button>
          </div>
        </div>
      </GlowingBackground>
    </div>
  );
};
