'use client'
import React from 'react'
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const testimonials = () => {
      const testimonials = [
    {
      quote:
        "This is due to their excellent service, competitive pricing and customer support. It’s throughly refresing to get such a personal touch.",
      name: "Sarah Chen",
      designation: "Product Manager at TechFlow",
      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "This is due to their excellent service, competitive pricing and customer support. It’s throughly refresing to get such a personal touch.",
      name: "Michael Rodriguez",
      designation: "CTO at InnovateSphere",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "This is due to their excellent service, competitive pricing and customer support. It’s throughly refresing to get such a personal touch.",
      name: "Emily Watson",
      designation: "Operations Director at CloudScale",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "This is due to their excellent service, competitive pricing and customer support. It’s throughly refresing to get such a personal touch.",
      name: "James Kim",
      designation: "Engineering Lead at DataPro",
      src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "This is due to their excellent service, competitive pricing and customer support. It’s throughly refresing to get such a personal touch.",
      name: "Lisa Thompson",
      designation: "VP of Technology at FutureNet",
      src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
  return (
    <div className='grid lg:grid-cols-[250px_auto] mt-10 pt-36 md:pt-16 text-white'>
      <div></div>
      <div className='h-screen md:h-[90vh] flex flex-col justify-center'>
<div className='flex justify-center'>
    <p className='text-4xl md:text-6xl leading-24 text-violet-500 text-shadow-md text-shadow-purple-400'>What Infected People <br/> Are Saying About Virus</p>
</div>
<div>
    <AnimatedTestimonials testimonials={testimonials} />
</div>
      </div>
    </div>
  )
}

export default testimonials
