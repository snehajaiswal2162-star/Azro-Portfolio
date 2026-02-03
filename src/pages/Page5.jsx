import { useGSAP } from '@gsap/react'
import { gsap} from 'gsap'
import React from 'react'
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Page5 = () => {

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function(){
    gsap.from('.rotatePage5Text',{
      transform: 'rotateX(50deg)',
      transformOrigin: 'center bottom',
      duration: 3,
      stagger: 1.5,
      ease: 'power3.out',
      opacity:0,
      scrollTrigger:{
        trigger: '#section5Page',
        start: 'top 80%',
        end: 'top -340%',
        scrub:1,
      }
    })
  })
  
  return (
    <div id='section5Page' className='w-screen text-black font-[anzo4] text-[40rem] leading-130 text-center overflow-hidden'>
        <div className='rotatePage5Text'>
           <h3>HELPING</h3>
        </div>
        <div className='rotatePage5Text'>
           <h3>MY </h3>
        </div>
        <div className='rotatePage5Text'>
           <h3>CLIENTS</h3>
        </div>
        <div className='rotatePage5Text'>
           <h3>TO ACHIEVE</h3>
        </div>
        <div className='rotatePage5Text'>
           <h3>DREAMS!</h3>
        </div>
    </div>
  )
}

export default Page5
