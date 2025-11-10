export const BackgroundVideo = () => {
  return (
    <div>
      <video
        autoPlay
        loop
        muted
        className="fixed top-0 left-0 w-auto h-auto z-[-10]"
      >
        <source src={"../video/default-background.mp4"} type="video/mp4" />
      </video>
    </div>
  );
};
