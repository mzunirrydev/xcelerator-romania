import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import { GlowingBackground } from "./GlowingBackground";

interface XceleratorProps extends PropsWithChildren {
  onClick: () => void;
}

export const XceleratorDialog = ({ onClick }: XceleratorProps) => {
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
          <div className="w-1/2">
            <h2 className="text-7xl font-bold">
              Xcelerator integration &{" "}
              <span className="text-[#98D02E]">technology</span>
            </h2>
            <h4 className="text-2xl">
              Flexible, modular, and scalable technology.
            </h4>
          </div>
          <div className="w-1/2">
            <p className="text-xl font-bold">
              Our platform is based on cloud services and APIs that allow fast
              integrations. It is modular and adaptable, evolving as the
              partnership grows.
            </p>
          </div>
          <div className="flex flex-col justify-center items-center gap-10">
            <div className="flex justify-center gap-10">
              <div className="flex justify-between items-center flex-col w-[160px] h-[130px] ">
                <Image
                  src={"/images/phone-tiny.png"}
                  width={50}
                  height={50}
                  objectFit="contain"
                  className="object-contain"
                  alt=""
                />
                <h3 className="text-sm font-bold">
                  Customer digital experience
                </h3>
              </div>
              <div className="flex justify-start items-center flex-col size-[160px] ">
                <Image
                  src={"/images/noun.png"}
                  width={100}
                  height={100}
                  objectFit="contain"
                  alt=""
                />
              </div>
              <div className="flex justify-start items-center flex-col size-[160px] ">
                <Image
                  src={"/images/sponsors.png"}
                  width={130}
                  height={130}
                  objectFit="contain"
                  alt=""
                />
              </div>
              <div className="flex justify-start items-center flex-col size-[160px] ">
                <Image
                  src={"/images/api.png"}
                  width={130}
                  height={130}
                  objectFit="contain"
                  alt=""
                />
              </div>
              <div className="flex justify-start items-center flex-col size-[160px] ">
                <Image
                  src={"/images/logo-vertical.png"}
                  width={150}
                  height={150}
                  objectFit="contain"
                  alt=""
                />
              </div>
            </div>
            <div className="flex justify-center gap-10">
              <h3 className="text-sm font-normal">100% Cloud based</h3>
              <h3 className="text-sm font-normal">|</h3>
              <h3 className="text-sm font-normal">API based integrations</h3>
              <h3 className="text-sm font-normal">|</h3>
              <h3 className="text-sm font-normal">Scalability</h3>
              <h3 className="text-sm font-normal">|</h3>
              <h3 className="text-sm font-normal">
                Fit for purpose (Build/Buy)
              </h3>
              <h3 className="text-sm font-normal">|</h3>
              <h3 className="text-sm font-normal">Lego block capabilities</h3>
              <h3 className="text-sm font-normal">|</h3>
              <h3 className="text-sm font-normal">Automation</h3>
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
