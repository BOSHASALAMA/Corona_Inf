'use client'
import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
 
} from "@/components/ui/pagination"
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { SearchIcon } from 'lucide-react'
import { toast } from "sonner"


export default function Information() {
const [first, setfirst] = useState([])
const [search, setSearch] = useState("")
const [xChange, setxChange] = useState(0)
const [yChange, setyChange] = useState(10)

async function getData ( x = 0,y = 10 ){
const url = 'https://covid-193.p.rapidapi.com/statistics';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '40cc8006b3msh3c7739fc664a37cp11cf99jsn8cd31d59948a',
		'x-rapidapi-host': 'covid-193.p.rapidapi.com'
	}
};
const result = await fetch(url, options);
const {response} =  await result.json();
const nullData = response.filter((ele)=>{
      return ele.continent !== null && !ele.country.includes("-") && ele.deaths.total !== null && ele.tests.total !== null && ele.country !== 'Congo'
    })

setfirst(nullData.slice(x,y))
setxChange(x)
setyChange(y)

}


useEffect(()=>{
getData() ; 

},[])
async function getDataParams(param){
const url = `https://covid-193.p.rapidapi.com/statistics?country=${param}`
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '40cc8006b3msh3c7739fc664a37cp11cf99jsn8cd31d59948a',
		'x-rapidapi-host': 'covid-193.p.rapidapi.com',
	},
 
};


	const result = await fetch(url, options);
	const {response} = await result.json();
  const nullData = response.filter((ele)=>{
      return ele.continent !== null && !ele.country.includes("-") && ele.deaths.total !== null && ele.tests.total !== null && ele.country !== 'Congo'
    })
setfirst(nullData)
}

 function submitData (){
if(document.getElementById("search").value === ""){
toast("Please enter A country")
}else{
getDataParams(search)
}
}

  return (
    <>
    <div className='flex justify-end md:justify-center items-center h-12 gap-2 overflow-hidden  bg-slate-950 my-3 mx-2 '>  
    
    <input id="search" type="text" placeholder="search" className="border border-gray-500/30 rounded-full h-full bg-transparent text-white w-[40%] md:w-[30%] pl-6 text-sm placeholder-gray-300 outline-none" onChange={(e)=>setSearch(e.target.value)}   />
    <Button  className="mr-1 h-10  rounded-full text-sm text-white transition active:scale-95" onClick={()=>submitData()}><SearchIcon/></Button>
    <div>
        <Button className="my-4 mx-2" onClick={()=>getData() }>reset</Button>

    </div>
    </div>
<div className='grid lg:grid-cols-[250px_auto]'> 
  <div className='  '></div>
   {first.length == 0 ?<div className='flex justify-center items-center h-[70vh]'><p className='text-5xl text-white'>no result </p></div> :
    <div id='inf' className=' flex flex-wrap justify-center gap-5 mx-3 my-5 py-5 m-auto '>{first.map((ele,i)=>(
        <div key={i} className='flex justify-center'>
<Card className="mt-4">
  
  <CardHeader>
    <Image src={`https://worldflags.net/assets/img/flags/${ele.country.toLowerCase()}-flag.webp`} width={200} height={200} alt='' className='m-auto'/>
    <CardTitle><p>{ele.country}</p></CardTitle>
  </CardHeader>
  <CardContent>
<p className='text-center'><span className='font-bold'>Population : </span>{ele.population}</p>
<p className='text-center'><span className='font-bold'>Last Update : </span>{ele.day}</p>
</CardContent>
  <CardFooter>

            <Dialog>
  <DialogTrigger className="bg-violet-500 text-white p-2 rounded-md cursor-pointer m-auto">view More

</DialogTrigger>
  <DialogContent className="">
    <DialogHeader className="flex justify-between">
                  <Image src={`https://worldflags.net/assets/img/flags/${ele.country.toLowerCase()}-flag.webp`} width={200} height={200} alt='' className='m-auto'/>

      <DialogTitle className="my-3 mr-auto">{ele.country}</DialogTitle>
                  <DialogDescription className="my-2 mr-auto  ">
<span className='font-bold'>continent : </span>{ele.continent}
      </DialogDescription>
            <DialogDescription className="my-2 mr-auto">
<span className='font-bold'>Population : </span>{ele.population}
      </DialogDescription>
                  <DialogDescription className="my-2 mr-auto">
<span className='font-bold'>Active : </span>{ele.cases.active}
      </DialogDescription>
                  <DialogDescription className="my-2 mr-auto">
<span className='font-bold'>Recovered : </span>{ele.cases.recovered}
      </DialogDescription>

            <DialogDescription className="my-2 mr-auto">
<span className='font-bold'>deaths : </span>{ele.deaths.total}
      </DialogDescription>
            <DialogDescription className="my-2 mr-auto">
<span className='font-bold'>Tests : </span>{ele.tests.total}
      </DialogDescription>

    </DialogHeader>
  </DialogContent>
</Dialog>  
  </CardFooter>
</Card>
        </div>
    ))}
    </div>
}
</div>
<Pagination >
  <div></div>
  <PaginationContent>
    <PaginationItem>
      <Button id='handleNone' onClick={()=>getData(xChange-10 ,yChange-10)} >Prev</Button>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#"className='text-white' >1</PaginationLink>
    </PaginationItem>
    <PaginationItem className='text-white'>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <Button  onClick={()=>getData(xChange+10 ,yChange+10)} >Next</Button>
    </PaginationItem>
  </PaginationContent>
</Pagination>
      </>
  )
}
