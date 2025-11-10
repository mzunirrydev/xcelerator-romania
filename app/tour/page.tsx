"use client";
import { GlowingBackground } from "../components/GlowingBackground";
import { GlassButton } from "../components/ui/GlassButton";
import Link from "next/link";
import Image from "next/image";

const App = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden font-sans bg-transparent text-white">
      <GlowingBackground>
        <div className="flex flex-col items-center justify-center gap-15">
          <h2 className="text-6xl">Demo tour</h2>
          <div className="flex items-center justify-center gap-10">
            <Link href={"/round-up-savings"}>
              <GlassButton
                width="w-[200px]"
                height="h-[340px]"
                rounded="rounded-[30px]"
                roundedBorder="rounded-[32px]"
                onClick={() => {}}
              >
                <div className="flex flex-col gap-10 items-center justify-center">
                  <h3 className="text-5xl">1</h3>
                  <p className="text-lg">Round-up savings</p>
                </div>
              </GlassButton>
            </Link>
            <Link href={"/investment-returns-flow"}>
              <GlassButton
                width="w-[200px]"
                height="h-[340px]"
                rounded="rounded-[30px]"
                roundedBorder="rounded-[32px]"
                onClick={() => {}}
              >
                <div className="flex flex-col gap-10 items-center justify-center">
                  <h3 className="text-5xl">2</h3>
                  <p className="text-lg">Investment returns flow</p>
                </div>
              </GlassButton>
            </Link>
          </div>
          <div>
            <Link
              href={"/hub"}
              className="hover:opacity-[0.8]  border-2 cursor-pointer rounded-full w-[150px] py-2 px-5 flex items-center justify-between"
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
      </GlowingBackground>
    </div>
  );
};

export default App;
