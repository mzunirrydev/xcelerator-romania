"use client";
import { GlowingBackground } from "../components/GlowingBackground";
import { useState } from "react";
import Image from "next/image";
import { GlassButton } from "../components/ui/GlassButton";
import { AnimatePresence } from "motion/react";
import React from "react";
import { twMerge } from "tailwind-merge";
import Link from "next/link";

const SuccessCases = () => {
  const [step, setStep] = useState(1);
  return (
    <div>
      <GlowingBackground>
        <div className="size-full  flex justify-between items-center flex-col py-5">
          <AnimatePresence>
            {step === 1 && (
              <React.Fragment>
                <div className="">
                  <h2 className="text-5xl font-bold">
                    Mercado Pago | Brazil and Mexico
                  </h2>
                </div>
                <div className="relative h-[450px] min-h-[450px] w-[700px] min-w-[700px] ">
                  <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-[500px] w-[600px]">
                    {/* CENTER IMAGE */}
                    <Image
                      src={"/images/big-hand.png"}
                      width={700}
                      height={700}
                      alt="hand"
                      objectFit="contain"
                    />
                  </div>
                  {/* LEFT */}
                  <div className="flex gap-3 items-center justify-center absolute top-[20%] -left-[15%] font-bold w-[200px]">
                    <span className="text-[#98D02E] text-5xl">#1</span>
                    <div>
                      <p>Latam company by market cap</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-center justify-center absolute top-[50%] -left-[15%] font-bold w-[200px]">
                    <span className="text-[#0387D6] text-5xl">3</span>
                    <div>
                      <p>years exclusivity, 4 countries</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 items-start justify-center absolute top-[80%] -left-[15%] font-bold w-[200px]">
                    <span className="text-[#98D02E] text-5xl">+100M</span>
                    <div>
                      <p>unique customers</p>
                    </div>
                  </div>
                  {/* RIGHT */}
                  <div className="flex gap-3 items-center justify-center absolute top-[20%] -right-[15%] font-bold ">
                    <span className="text-4xl">Xcelerator solutions</span>
                  </div>
                  <div className="flex gap-3 items-center justify-center absolute top-[40%] -right-[5%] font-bold ">
                    <Image
                      src={"/images/simple-integration-text.png"}
                      width={320}
                      height={320}
                      objectFit="contain"
                      alt=""
                    />
                  </div>
                  <div className="flex gap-3 items-center justify-center absolute top-[60%] -right-[10%] font-bold ">
                    <Image
                      src={"/images/machine-learning-text.png"}
                      width={320}
                      height={320}
                      objectFit="contain"
                      alt=""
                    />
                  </div>
                  <div className="flex gap-3 items-center justify-center absolute top-[80%] -right-[15%] font-bold ">
                    <Image
                      src={"/images/dinamic-pricing-text.png"}
                      width={320}
                      height={320}
                      objectFit="contain"
                      alt=""
                    />
                  </div>
                </div>
              </React.Fragment>
            )}
            {step === 2 && (
              <React.Fragment>
                <div className="">
                  <h2 className="text-5xl font-bold">
                    Mercado Pago | Claims in 2 hours
                  </h2>
                </div>
                <div className="relative size-full flex justify-around items-center">
                  <div className="flex flex-col gap-5 justify-center items-center">
                    <div className="bg-white border-2 border-black rounded-3xl relative h-[350px] w-[200px]">
                      <div className="bg-black rounded-full w-[100px] h-[30px] bottom-10 left-1/2 -translate-x-1/2 absolute" />
                    </div>
                    <h4 className="text-2xl">Claim entry in Meli App</h4>
                  </div>
                  <div>
                    <Image
                      src={"/images/api-connect.png"}
                      width={250}
                      height={250}
                      objectFit="contain"
                      alt=""
                    />
                  </div>
                  <div>
                    <GlassButton
                      width="w-[700px]"
                      height="h-full"
                      rounded="rounded-[30px]"
                      roundedBorder="rounded-[32px]"
                      onClick={() => {}}
                    >
                      <div className="grid grid-cols-2 gap-10">
                        <div className="flex justify-center items-center flex-col gap-3">
                          <Image
                            src={"/images/recycle.png"}
                            alt=""
                            width={65}
                            height={65}
                          />
                          <h4 className="text-[19px] font-semibold">
                            Optical Character Recognition
                          </h4>
                          <p className="text-sm">
                            Identification of information provided by the
                            customer
                          </p>
                        </div>
                        <div className="flex justify-center items-center flex-col gap-3">
                          <Image
                            src={"/images/file-edit.png"}
                            alt=""
                            width={65}
                            height={65}
                          />
                          <h4 className="text-[19px] font-semibold">
                            Business rules application
                          </h4>
                          <p className="text-sm">
                            Identification of information provided by the
                            customer
                          </p>
                        </div>
                        <div className="flex justify-center items-center flex-col gap-3">
                          <Image
                            src={"/images/sparkle.png"}
                            alt=""
                            width={65}
                            height={65}
                          />
                          <h4 className="text-[19px] font-semibold">
                            Optical Character Recognition
                          </h4>
                          <p className="text-sm">
                            Identification of information provided by the
                            customer
                          </p>
                        </div>
                        <div className="flex justify-center items-center flex-col gap-3">
                          <Image
                            src={"/images/sparkle.png"}
                            alt=""
                            width={65}
                            height={65}
                          />
                          <h4 className="text-[19px] font-semibold">
                            Optical Character Recognition
                          </h4>
                          <p className="text-sm">
                            Identification of information provided by the
                            customer
                          </p>
                        </div>
                      </div>
                    </GlassButton>
                  </div>
                </div>
              </React.Fragment>
            )}
          </AnimatePresence>
          <div className="flex flex-col gap-5 w-[125px]">
            <div className="flex gap-2 w-full justify-between">
              <button
                className={twMerge(
                  step === 1 ? "opacity-40" : "opacity-100",

                  "size-[55px] rounded-full border-1 flex justify-center items-center cursor-pointer bg-[rgba(0,0,0,0.3)]"
                )}
                disabled={step === 1}
                onClick={() => setStep(step - 1)}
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
                  step === 2 ? "opacity-40" : "opacity-100",
                  "size-[55px] rounded-full border-1 flex justify-center cursor-pointer items-center bg-[rgba(0,0,0,0.3)]"
                )}
                disabled={step === 2}
                onClick={() => setStep(step + 1)}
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
            <div>
              <Link
                href={"/hub"}
                className="hover:opacity-[0.8]  border-2 cursor-pointer rounded-full w-full py-2 px-5 flex items-center justify-between"
              >
                <Image
                  src={"/images/chevron-left.png"}
                  width={30}
                  height={30}
                  alt="chevron-left"
                />

                <span className="text-lg font-semibold">Back</span>
              </Link>
            </div>
          </div>
        </div>
      </GlowingBackground>
    </div>
  );
};

export default SuccessCases;
