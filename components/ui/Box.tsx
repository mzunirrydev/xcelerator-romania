import React, { PropsWithChildren, HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

interface BoxProps extends PropsWithChildren<HTMLAttributes<HTMLDivElement>> {
  width?: string;
  height?: string;
  rounded?: string;
  roundedBorder?: string;
  onClick?: () => void;
}

export const Box = ({
  children,
  width = "w-auto",
  height = "h-auto",
  rounded = "rounded-xl",
  roundedBorder = "rounded-xl",
  onClick,
  className,
  ...rest
}: BoxProps) => {
  return (
    <div
      className={twMerge(
        "relative group p-[2px] transition-all duration-800",
        roundedBorder,
        className
      )}
      style={{
        background:
          "linear-gradient(135deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.1) 40%, rgba(255, 255, 255, 0.1) 60%, rgba(255, 255, 255, 0.5))",
      }}
      {...rest}
    >
      <div
        onClick={onClick}
        className={twMerge(
          "relative flex justify-center items-center p-5 px-9 box-border bg-black/75 backdrop-blur-md shadow-[inset_0_0_5px_rgba(255,255,255,0.05),_0_15px_25px_rgba(0,0,0,0.3)] text-white text-center text-xl font-light tracking-wide overflow-hidden transition-all duration-800 z-10",
          width,
          height,
          rounded
        )}
      >
        {children}
        <div
          className={twMerge("absolute inset-0 opacity-0", rounded)}
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.1) 40%, rgba(255, 255, 255, 0.1) 60%, rgba(255, 255, 255, 0.5))",
          }}
        />
      </div>
    </div>
  );
};
