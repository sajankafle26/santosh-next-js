"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

function Header() {
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch('https://fakestoreapi.com/products/categories').then(a=>a.json()).then(b=>setData(b))
    },[])
  return (
   <>
   <header className='py-5'>
    <div className="container mx-auto">
        <h1>LOGO</h1>
    </div>
   </header>
   <nav className='bg-red-600 py-3 text-white'>
    <div className="container mx-auto">
    <ul className='flex gap-5'>
        <li><Link href='/'>Home</Link></li>
        <li><Link href='/about'>About</Link></li>
        <li><Link href='/services'>Services</Link></li>
        {data.map((a)=><li><Link href={`/category/${a}`}>{a}</Link></li>)}
    </ul>
    </div>
   </nav>
   </>
  )
}

export default Header