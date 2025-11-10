import { motion } from "framer-motion";
import React, { ReactNode, useState } from "react";
import { twMerge } from "tailwind-merge";

type Accessories =
  | {
      leftAccessory?: ReactNode;
      rightAccessory?: never;
      leftAccessoryProps: AccessoryProps;
      rightAccessoryProps?: never;
    }
  | {
      rightAccessory?: ReactNode;
      leftAccessory?: never;
      rightAccessoryProps: AccessoryProps;
      leftAccessoryProps?: never;
    }
  | {
      leftAccessory?: ReactNode;
      rightAccessory?: ReactNode;
      leftAccessoryProps: AccessoryProps;
      rightAccessoryProps: AccessoryProps;
    }
  | {
      leftAccessory?: never;
      rightAccessory?: never;
      leftAccessoryProps?: never;
      rightAccessoryProps?: never;
    };

type AccessoryProps = {
  initialColor: string;
  hoverColor: string;
};

type ButtonProps = {
  children: ReactNode;
  underline?: boolean;
  className?: string;
  classNames?: {
    innerWrapper?: string;
  };
  href?: string;
  target?: string;
  stopAnimation?: boolean;
  onClick?: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
  type?: "button" | "submit" | "reset";
} & Accessories;

export function ButtonBackground({
  className,
  leftAccessory,
  rightAccessory,
  children,
  stopAnimation,
  isLoading,
  href,
  target,
  isDisabled,
  classNames,
  type,
  leftAccessoryProps,
  rightAccessoryProps,
  ...props
}: ButtonProps) {
  const neonColor = "#22c55e";
  const white = "#fff";

  const motionProps = stopAnimation
    ? {}
    : {
        initial: {
          color: white,
          textShadow: `
            0 0 5px ${white},
            0 0 10px ${white},
            0 0 15px ${neonColor},
            0 0 25px ${neonColor},
            0 0 40px ${neonColor}
          `,
        },
        whileHover: {
          backgroundPositionX: "-100%",
          color: "#000",
          transition: {
            duration: 0.5,
            textShadow: { duration: 0.5 }, // Añade una transición para la sombra
          },
        },
        style: {
          background:
            "linear-gradient(to right, hsla(0, 0%, 0%, 0.5) 50%, hsla(var(--green)) 50%)",
          backgroundSize: "200%",
          cursor: "pointer",
        },
      };

  const [isHover, setIsHover] = useState(false);

  const toggleHover = () => {
    setIsHover(!isHover);
  };

  const getAccessoryStyle = (props: AccessoryProps | undefined) => {
    return isHover
      ? { color: props?.hoverColor }
      : { color: props?.initialColor };
  };

  const filteredProps = { ...props };

  if (href) {
    return (
      <motion.a
        href={isDisabled ? undefined : href}
        target={isDisabled ? undefined : target}
        {...motionProps}
        className={twMerge(
          className,

          isLoading || isDisabled ? "cursor-not-allowed opacity-50" : ""
        )}
        {...filteredProps}
        onMouseEnter={toggleHover}
        onMouseLeave={toggleHover}
      >
        <div
          className={twMerge(
            "flex items-center gap-3",
            classNames?.innerWrapper
          )}
        >
          {leftAccessory &&
            React.cloneElement(
              leftAccessory as React.ReactElement,
              getAccessoryStyle(leftAccessoryProps)
            )}

          {children}
          {rightAccessory &&
            React.cloneElement(
              rightAccessory as React.ReactElement,
              getAccessoryStyle(rightAccessoryProps)
            )}
        </div>
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      className={twMerge(
        className,
        isLoading || isDisabled ? "cursor-not-allowed opacity-50" : ""
      )}
      {...filteredProps}
      disabled={isLoading || isDisabled}
      onMouseEnter={toggleHover}
      onMouseLeave={toggleHover}
      type={type}
    >
      <div
        className={twMerge("flex items-center gap-3", classNames?.innerWrapper)}
      >
        {leftAccessory &&
          React.cloneElement(
            leftAccessory as React.ReactElement,
            getAccessoryStyle(leftAccessoryProps)
          )}

        {children}
        {rightAccessory &&
          React.cloneElement(
            rightAccessory as React.ReactElement,
            getAccessoryStyle(rightAccessoryProps)
          )}
      </div>
    </motion.button>
  );
}
