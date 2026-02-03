import { useGSAP } from '@gsap/react'
import React from 'react'
import {gsap} from 'gsap'

const Page1Bottom = () => {

   useGSAP(function(){
    gsap.to('.rotate img',{
        rotation: 360,
        duration: 7,
        repeat: -1,
        ease: "linear"
    })
   })

  return (
    <div className='absolute bottom-5 w-full flex justify-between items-center text-white'>
        <div className='pl-10 pt-20 text-2xl'>
      <h3 className='font-bold'>BRAND DESIGN | WEBSITE DESIGN</h3>
      <h3 className='text-gray-400 font-thin'>BESPOKE FREELANCE</h3>
    </div>

    <div className='space-x-30 rotate'>
        <img  className='mb-10 ' src="https://static.wixstatic.com/media/f1c650_ed71078001ef401889b71537cca76dc4~mv2.png/v1/fill/w_100,h_100,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/cssda-wotd-white.png" alt="" />
        <img  src="https://static.wixstatic.com/media/f1c650_64de2af00f41462e8aecc3d04537f9b4~mv2.png/v1/fill/w_100,h_100,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/EN_legend_large.png" alt="" />
    </div>
    </div>
  )
}

export default Page1Bottom
