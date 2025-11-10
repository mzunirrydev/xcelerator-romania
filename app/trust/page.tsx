"use client";
import React from "react";
import ParticleCanvas from "@/components/Particles";
import Circles from "@/components/Circles";
import { ButtonBackground } from "../components/ui/ButtonBackground";
import { useRouter } from "next/navigation";
import Image from "next/image";

const App = () => {
  const router = useRouter();

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans bg-transparent text-white flex justify-center items-center">
      <ParticleCanvas />
      <Circles />
      <h3 className="fixed top-10 w-[420px]  text-md font-semibold text-center z-10">
        En Chile el 78% confía en su banco para comprar seguros. Pero{" "}
        <span className="text-[#60AB76]"> solo el 35% </span>tiene un seguro de
        vida en créditos de consumo. Esa es la oportunidad que{" "}
        <span className="text-[#60AB76]">Xcelerator abre para ti.</span>
      </h3>
      <div>
        <Image
          src={"/images/phone-tour.png"}
          width={190}
          height={190}
          objectFit="contain"
          alt="phone"
          className="fixed top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-10"
        />
      </div>
      <ButtonBackground
        onClick={() => router.push("/xcelerator")}
        className="rounded-full text-sm px-9 py-0 h-[55px] border-2 border-[hsla(var(--green))] font-normal fixed bottom-10 z-10"
      >
        Ver propuesta
      </ButtonBackground>
    </div>
  );
};

export default App;
