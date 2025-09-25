"use client"
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function page() {
    let {cid}=useParams()
        let [data, setData]=useState([])
        useEffect(()=>{
            fetch(`https://fakestoreapi.com/products/category/${cid}`).then(a=>a.json()).then(b=>setData(b))
        },[cid])
  return (
     <div className="container mx-auto">
      <div className="grid grid-cols-4">
        {data.map((a)=>(
          <div className='border'>
            <img className='w-full h-[230px] object-contain' src={a.image} alt="" />
            <p>{a.title}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default page