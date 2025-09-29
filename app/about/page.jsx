'use client'
import React from 'react'
import { TypeAnimation } from 'react-type-animation';
import { motion } from "motion/react";
import { LampContainer } from "@/components/ui/lamp";
export default function about() {


  return (
    <div className='grid lg:grid-cols-[250px_auto]'>
<div></div>
  <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-2xl font-medium tracking-tight text-transparent md:text-4xl"
      >
        Coronavirus disease is an infectious disease <br /> caused by a new virus <br /> <br/>Millions of People are Infected by this Virus
      </motion.h1>
    </LampContainer>
    </div>
  )
}
