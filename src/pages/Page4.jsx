import React from "react";

const Page4 = () => {
  return (
    <div className="h-screen w-screen bg-white p-5 ">
      <div className="bg-black rounded-[55px] h-full w-full relative">
        <video
          controls
          muted
          loop
          autoPlay
          className="h-full w-full object-cover absolute rounded-[55px] z-10"
          src="/public/Video/file1.mp4"
        ></video>
        <div className="absolute z-50 font-[anzo4] ">
          <h1 className="text-gray-400 text-[20vw] leading-[19vw] pl-12">
            WHAT
          </h1>
          <h1 className="text-white text-[20vw] leading-[12vw] pl-15">I DO</h1>
          <div className="text-white pl-15 p-18 font-[anzo2] text-lg">
            <h3>I DESIGN AND DEVELOP</h3>
            <h4 className="font-[anzo3]">MODERN, IMPACTFUL AND LUXURIOUS</h4>
            <h3>websites that seamlessly bridge your goal with</h3>
            <h3>need of your clients.</h3>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Page4;
