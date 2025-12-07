import React from 'react'
// import {amazon,netflix,hub,diiblle ,notion,zoom}
import amzon from '../assets/amzon.png'
import diiblle from '../assets/diiblle.png'
import netflix from '../assets/netflix.png'
import hub from '../assets/hub.png'
import zoom from '../assets/zoom.png'
import notion from '../assets/notion.png'

const Stat = () => {
  return (
    <div className="mt-[-290px] sm:mt-0">
    <div className=' w-full h-auto flex sm:flex-row flex-col items-center sm:gap-[200px]  gap-5 mt-[300px] sm:mt-[50px] ml-2 sm:ml-[100px]'>
        <img src={amzon} alt="" className="" />
       <img src={diiblle} alt="" className="" />
        <img src={netflix} alt="" className="" />
         <img src={zoom} alt="" className="" />
        <img src={hub} alt="" className="" />
        <img src={notion} alt="" className="" />      


    
    </div>
    </div>
  )
}

export default Stat
