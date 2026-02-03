import React, { useState } from "react";
import { useRef } from "react";
import TiltText from "../assets/components/TiltText";
import Page1Bottom from "../assets/components/Page1Bottom";
import {useGSAP} from '@gsap/react'
import {gsap} from 'gsap'

const Page1 = () => {
  const tiltRef = useRef(null);
  const [xVal,setXVal] = useState(0)
  const [yVal,setYVal] = useState(0)


  const mouseMoving = (e) => {
    setXVal((e.clientX - tiltRef.current.getBoundingClientRect().x - tiltRef.current.getBoundingClientRect().width/2)/30)
    setYVal(-(e.clientY - tiltRef.current.getBoundingClientRect().y - tiltRef.current.getBoundingClientRect().height/2)/30)
    tiltRef.current.style.transform = `rotateX(${yVal}deg) rotateY(${xVal}deg)`
  };

  useGSAP(
    () => {
      if (!tiltRef.current) return;

      gsap.to(tiltRef.current, {
        rotationX: yVal,      
        rotationY: xVal,    
        transformPerspective: 1000,
        duration: 0.6,
        ease: "power3.out"
      });
    },
    { dependencies: [xVal, yVal] }
  );


  return (
    <div
      onMouseMove={(e) => {
        mouseMoving(e);
      }}
      className="h-screen w-screen bg-white p-5 relative overflow-x-hidden"
    >
      <div className="page1-in relative shadow-xl shadow-gray-600 h-full w-full rounded-[45px] p-10 bg-[url(https://static.wixstatic.com/media/f1c650_678c0ceab5194893872c60fa3be4bcdc~mv2.jpg/v1/fill/w_1854,h_885,fp_0.69_0.64,q_85,usm_0.66_1.00_0.01,enc_auto/ANZO.jpg)] bg-cover">
        <img
          className="absolute ml-10"
          src="https://static.wixstatic.com/media/f1c650_35a00b1fe6ce403eb237970ec8d34f79~mv2.png/v1/fill/w_99,h_99,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/Frame%2053.png"
          alt=""
        />

        <TiltText abc={tiltRef}/>
        <Page1Bottom />
      </div>
    </div>
  );
};

export default Page1;
