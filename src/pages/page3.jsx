import React from 'react'

const page3 = () => {
  return (
    <div className='relative h-screen w-screen flex justify-center items-center'>
        <img className='absolute h-[75vh] w-[74vw] z-20' src="https://static.wixstatic.com/media/f1c650_23c4e7bcc6294676abdb81290a836c2b~mv2.png/v1/fill/w_1248,h_717,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/try.png" alt="" />
      <video autoPlay loop muted controls className='relative z-10 h-[60vh] w-[55vw] object-cover' src="https://video.wixstatic.com/video/f1c650_ec0546cb7b10485c8753983f298c6ea4/360p/mp4/file.mp4"></video>
      <div className='h-0.5 w-[65%] absolute z-0 bg-black top-[30%]'></div>
      <div className='h-0.5 w-[80%] absolute z-0 bg-black top-[50%]'></div>
      <div className='h-0.5 w-[99%] absolute z-0 bg-black top-[70%]'></div>
    </div>
  )
}

export default page3
