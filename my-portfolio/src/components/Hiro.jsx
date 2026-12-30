import React from 'react'
import { motion } from 'motion/react' 
import Typewriter from 'typewriter-effect';
import { assets } from '../assets/assets'
import computer from '../assets/computer.svg'


function Hiro() {
  return (
  
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    viewport={{ once: true }}
    id="home"
    className=" font-primary w-full min-h-screen flex items-center pt-24 pb-16 bg-linear-to-br from-[#09090b] via-[#17090d] to-[#050505] px-16"
  >
    <div className="flex flex-col md:flex-row items-center justify-between w-full px-6">
      <div className="md:w-1/2 mb-10 md:mb-0 text-white text-[300px] md:text-5xl font-bold">
        <div className='flex gap-2'><span className='text-purple-700'>Hi,</span>I'm MAHIDUL ISLAM</div> 
          <div className='flex gap-3'>
            <span>I'm a</span> 
              <Typewriter
  options={{ loop: true, delay: 75, deleteSpeed: 40 , cursorBlink: false }}
  onInit={(typewriter) => {
    typewriter
      .typeString('Web Developer')
      .pauseFor(1500)
      .deleteAll()
      .typeString('UI Developer')
      .pauseFor(1500)
      .deleteAll()
      .typeString('React Developer')
      .pauseFor(45000) // ৪৫ সেকেন্ড
      .deleteAll()
      .start();
  }}
        className='text-yellow-400'/>

          </div>
          <p className='text-lg mt-5 font-normal'>I create stunning web experiences with modern technologies and <br />innovative design.</p>

          <div className='text-[18px] mt-10 flex items-center gap-5'>
        <a href="/" className='p-5 bg-blue-600 rounded-2xl  shadow-lg hover:bg-blue-900 transition-all duration-300 ease-out hover:translate-y-[-5px]'>View Projects</a>
        <a href="/"className='p-5  rounded-2xl  shadow-lg border   border-wite  transition-all duration-300 ease-out hover:translate-y-[-5px]'>About Me</a>
      </div>
      </div>
  
    </div>
    
    {/* ডানপাশ */}
    <div className='md:w-1/2 flex justify-center'>
      <div className='rounded-full'>
      <img src={computer} alt="কোডিং করার কম্পিউটার" className="w-72 md:w-80 lg:w-[550px] h-auto" />
      </div>
    </div>
  </motion.div>
)
}

export default Hiro