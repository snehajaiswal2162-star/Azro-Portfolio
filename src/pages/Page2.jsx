import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React from "react";

const Page2 = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.from(".rotateText", {
      transform: "rotateX(50deg)",
      transformOrigin: "center bottom",
      duration: 3,
      ease: "power3.out",
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rotateText",
        markers: false,
        start: "top 70%",
        end: "top -400%",
        scrub: 1,
      },
    });
  });

  return (
    <div
      id="sectionPage2"
      className="w-screen text-center pt-20 overflow-hidden"
    >
      <h3 className="text-2xl text-gray-500 font-[anzo3]">
        @ anzo.studio 2024 | designed and developed
      </h3>
      <div className="rotateText font-[anzo4] text-[40rem] leading-130">
        <h1>IMPACTFUL</h1>
      </div>
      <div className="rotateText font-[anzo4] text-[40rem] leading-130">
        <h1>DESIGN</h1>
      </div>
      <div className="rotateText font-[anzo4] text-[40rem] leading-130">
        <h1>IS THE</h1>
      </div>
      <div className="rotateText font-[anzo4] text-[40rem] leading-130">
        <h1>DESIGN</h1>
      </div>
      <div className="rotateText font-[anzo4] text-[40rem] leading-130">
        <h1>THAT'S</h1>
      </div>
      <div className="rotateText font-[anzo4] text-[40rem] leading-130">
        <h1>WORKS</h1>
      </div>

      <div className="flex justify-center items-center gap-20 mt-35">
        <img
          className="w-45 "
          src="https://wallpapers.com/images/hd/tesla-logo-4k-e6lnovhnu0tvkthy.jpg"
          alt=""
        />
        <img
          className="w-15 h-15"
          src="data:image/webp;base64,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"
          alt=""
        />
        <img
          className="w-45 "
          src="https://tse1.mm.bing.net/th/id/OIP.LSYm5_DqrSAhy5jEwyEBUgHaCZ?rs=1&pid=ImgDetMain&o=7&rm=3"
          alt=""
        />
        <img
          className="w-45 "
          src="https://pngimg.com/d/google_PNG19624.png"
          alt=""
        />
        <img
          className="w-45 "
          src="https://logos-world.net/wp-content/uploads/2022/04/Behance-Logo-2005.png"
          alt=""
        />
      </div>

     <div className="pl-[35%]">
       <hr className="w-60 text-5xl pl-[50%]" />
     </div>
    </div>
  );
};

export default Page2;
