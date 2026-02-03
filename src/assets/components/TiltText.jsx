import React from "react";
import {useRef} from 'react'


const TiltText = (props) => {
  return (
    <div id="tiltDiv" ref={props.abc} className="mt-50 pl-10 font-[anzo2] text-white">
      <h1 className="text-[70px] ">
        I AM <span className="text-black"> DARK MODE</span>
        <span>™</span>
      </h1>
      <h1 className="text-[130px] leading-20">DESIGNER</h1>
      <h1 className="text-[65px] leading-25">TO HIRE</h1>
    </div>
  );
};

export default TiltText;
