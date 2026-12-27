import React from 'react'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import { useState } from 'react'

export default function Navbar(props) {

  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
    <nav className='fixed w-full bg-dark-bg/90 backdrop-blur-sm py-4 px-8 shadow-lg font-primary'>
    <div className="contenar mx-auto flex items-center justify-between">
    <div className="logo fe text-3xl">
      <a href="/">
      {props.TitleName}
      </a>
      </div>

      <div className='hidden md:flex gap-10'>
        <a href="/" className='relative text-white transition-all duration-300 hover:text-purple-400 group'>
        <span>Home</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
        </a>
        <a href="About" className='relative text-white transition-all duration-300 hover:text-purple-400 group'>
        <span>About</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
        </a>
        <a href="skills" className='relative text-white transition-all duration-300 hover:text-purple-400 group'>
        <span>Skills</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
        </a>
        <a href="projects" className='relative text-white transition-all duration-300 hover:text-purple-400 group'>
        <span>Projects</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
        </a>
        <a href="exprience" className='relative text-white transition-all duration-300 hover:text-purple-400 group'>
        <span>Exprience</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
        </a>
      </div>
            <div className='md:hidden text-2xl cursor-pointer'>
              {
                isOpen ?  <FaXmark className='text-2xl cursor-pointer' onClick={()=>{setIsOpen(!isOpen)}}/> : <FaBars className='text-2xl cursor-pointer'onClick={()=>{setIsOpen(!isOpen)}}/>
              }
             
             
            </div>
      </div>

      {isOpen && (
  <div className="md:hidden flex flex-col items-center gap-5 text-[19px] my-6 h-screen">
    <span className='w-full h-0.5 bg-amber-50'></span>

    <a href="/" className='relative text-white transition-all duration-300 hover:text-purple-400 group' onClick={() => setIsOpen(false)}>
      <span>Home</span>
      <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="About" className='relative text-white transition-all duration-300 hover:text-purple-400 group' onClick={() => setIsOpen(false)}>
      <span>About</span>
      <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="skills" className='relative text-white transition-all duration-300 hover:text-purple-400 group' onClick={() => setIsOpen(false)}>
      <span>Skills</span>
      <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="projects" className='relative text-white transition-all duration-300 hover:text-purple-400 group' onClick={() => setIsOpen(false)}>
      <span>Projects</span>
      <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="experience" className='relative text-white transition-all duration-300 hover:text-purple-400 group' onClick={() => setIsOpen(false)}>
      <span>Experience</span>
      <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>
  </div>
)}
    </nav>
    </>
  )
}

