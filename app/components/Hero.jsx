'use client'
import { Button } from '@/components/ui/button'
import React from 'react'
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { TypeAnimation } from 'react-type-animation';
import Link from 'next/link';


export default function Hero() {
  return (

<div className="grid lg:grid-cols-[250px_auto] mt-10 bg-white w-full h-[90vh]  " >
<div></div>

    <div className="hero"  >
          <BackgroundBeamsWithCollision className='w-full'>
      <h2 className="text-2xl relative z-20 md:text-4xl lg:text-7xl font-bold text-center text-purple-400 dark:text-white font-sans tracking-tight">
        Corona Virus Inf Data?{" "}
        <div className="relative mx-auto  w-max [filter:drop-shadow(0px_1px_3px_rgba(27,_37,_80,_0.14))] flex flex-cp">
          <div className="relative bg-clip-text text-transparent bg-no-repeat bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 py-4">
            <p className="text-lg md:text-xl">
              <TypeAnimation
                sequence={[
        // Same substring at the start will only be typed out once, initially
        'Exploring Countries',
        1000, // wait 1s before replacing "Mice" with "Hamsters"
        'Go to Information page',
        1000,
       
      ]}
      wrapper="span"
      speed={50}
      style={{ fontSize: '2em', display: 'inline-block' }}
      repeat={Infinity}
    /></p>
          </div>
        </div>
        <Link href='/information'> <Button className='mt-5' ><span>G e t</span>s t a r t e d</Button></Link>

      </h2>
    </BackgroundBeamsWithCollision>
    </div>
  
  </div>

)
}
