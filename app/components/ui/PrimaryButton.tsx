import { twMerge } from "tailwind-merge";

const positionMap: { [key: string]: string } = {
  center: "flex justify-center items-center",
  bottom: "flex justify-center items-end",
  top: "flex justify-center items-start",
  left: "flex justify-start items-center",
  right: "flex justify-end items-center",
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const PrimaryButton = (props: any) => {
  console.log("props: ", props);
  return (
    <div className={twMerge("h-[200vh]")}>
      <div
        className={twMerge(
          "sticky top-0 h-[100vh]",
          `${positionMap["center"]}`
        )}
      >
        <a className="glitch-button">
          {/* <a href={props?.cta?.url || "#"} className="glitch-button"> */}
          <span className="text">
            Descubres
            <br />
            MetLife Xcelerator
          </span>
          <div className="inner-rings"></div>
          <div className="glitch-fragments">
            <span className="fragment"></span>
            <span className="fragment"></span>
            <span className="fragment"></span>
            <span className="fragment"></span>
          </div>
          <div className="hover-ring"></div>
        </a>
      </div>
    </div>
  );
};
