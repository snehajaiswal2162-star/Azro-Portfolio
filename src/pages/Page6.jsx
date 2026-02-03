import React from 'react'

const Page6 = () => {
  return (
    <div>
        <div className="h-screen w-screen bg-white p-5 ">
      <div className="bg-black rounded-[55px] h-full w-full relative">
        <video
          controls
          muted
          loop
          autoPlay
          className="h-full w-full object-cover absolute rounded-[55px] z-10"
          src="/public/Video/file.mp4"
        ></video>
        <div className='absolute z-50 font-[anzo4] text-white text-[40vw] leading-140 pl-15 '>
            <h1>ABOUT</h1>
        </div>
        <div></div>
      </div>
    </div>
    </div>
  )
}

export default Page6
