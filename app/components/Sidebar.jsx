'use client'
import Image from 'next/image'
import React from 'react'
import Logo from '@/assets/virus1.png'
import Link from 'next/link'
import { BookMarked, CircleX, Flag, Globe, House, Menu, MessageSquareMore} from 'lucide-react'
export default function Sidebar() {
  function visible (){
    document.querySelector('.sidebar').classList.toggle('left-[-300px]')
  }
  return (
<>
<span className='absolute text-white text-4xl top-5 left-4 cursor-pointer ' onClick={visible}>
<Menu className='px-2 bg-gray-700 rounded-md w-8 h-8 relative z-40'/>
</span>
<div id='side' className='sidebar fixed top-0 bottom-0 lg:left-0 left-[-300px] p-2 w-[250px] overflow-y-auto bg-slate-950  shadow-xl/20 shadow-violet-500/50 z-50'>

<div className='text-gray-100 text-xl border-b-1 border-gray-600 pb-3'>
<div className='p-2.5 mt-1 flex items-center'>
<Image src={Logo} width={30} height={30} alt='Logo'/>
<h1 className='font-extrabold text-gray-200 text-[20px] ml-2'>Corona_Inf </h1>
<CircleX className='ml-auto cursor-pointer lg:hidden' onClick={visible}/>
</div>
</div>
<Link href="/">
<div className='p-2.5 mt-3 flex items-center rounded-md px-4 duration-200 cursor-pointer hover:bg-violet-500 text-gray-100'>
<House className='w-[8%]'/>
<span className='text-[15px] ml-4 text-gray-200'>Home</span>
</div>
</Link>
<Link href='/about'>
<div className='p-2.5 mt-3 flex items-center rounded-md px-4 duration-200 cursor-pointer hover:bg-violet-500 text-gray-100'>
<Flag className='w-[8%]'/>
<span className='text-[15px] ml-4 text-gray-200'>About</span>
</div>
</Link>
<Link href='/testimonials'>
<div className='p-2.5 mt-3 flex items-center rounded-md px-4 duration-200 cursor-pointer hover:bg-violet-500 text-gray-100'>
<Globe className='w-[8%]'/>
<span className='text-[15px] ml-4 text-gray-200'>Testimonials</span>
</div>
</Link>
<Link href="/information">
<div className='p-2.5 mt-3 flex items-center rounded-md px-4 duration-200 cursor-pointer hover:bg-violet-500 text-gray-100 '>
<BookMarked className='w-[8%]'/>
<span className='text-[15px] ml-4 text-gray-200'>Information</span>
</div>
</Link>
<ul className="p-1 mt-8 flex items-center text-gray-100">

      <li className=''>
        <details className="group [&_summary::-webkit-details-marker]:hidden ">
          <summary
            className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-gray-100 hover:bg-violet-500 "
          >
           <MessageSquareMore className='w-4'/>

            <span className="text-sm font-medium ml-4"> Contact </span>

            <span className="shrink-0 transition duration-300 group-open:-rotate-180 ml-26 hover:bg-violet-400 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </summary>

          <ul className="mt-2 space-y-1 p-4">
            <li>
              <a href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 hover:bg-violet-500 hover:text-gray-100">
                 Personal
               </a>
            </li>

            <li>
              <a
                href="#"
                className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 hover:bg-violet-500 hover:text-gray-100"
              >
                Social
              </a>
            </li>
          </ul>
        </details>
      </li>
      </ul>
</div>
</>
  )
}
