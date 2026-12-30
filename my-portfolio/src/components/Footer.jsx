import React from 'react'
import { motion } from 'motion/react'
import { MdOutlineMailOutline } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsappSquare ,FaInstagramSquare , FaTelegram} from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { div } from 'framer-motion/client';

function Footer() {

  let Icon = [<FaWhatsappSquare className=''/>,<FaInstagramSquare/>, <FaTelegram/> , <FaGithub/>]
  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 120 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      viewport={{ once: true }}
      id="Footer"
      className="scroll mt-32 bg-dark-bg"
    >

        <footer className='border-t border-violet-500/40 bg-[#17141f] px-6 pt-15 pb-3.5  flex flex-col items-center font-primary'>
          {/* naem div */}
          <div className='text-4xl flex flex-col gap-4 items-center'>
            <span>MAHIDUL ISLAM MON</span>
            <span className='w-150 h-px bg-amber-50'></span>
          </div>
            {/* email && Number */}
            <div className='flex items-center gap-6 mt-9 text-[18px]'>
              <span className='flex items-center gap-2'><MdOutlineMailOutline  className='text-2xl'/> : m797673717@gmail.com</span>
              <span className='flex items-center gap-2 tracking-widest'><FaPhoneAlt/>: 01825700719</span>
            </div>

            {/* ICON */}

            <div className='flex items-center gap-5 mt-10'>

              {Icon.map((icon)=> (
                <div className='text-3xl'>
                    {icon}
                </div>
              ))}

            </div>
            
            {/* <span className='w-full h-px bg-gray-950/80 mt-28'></span> */}

            <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 px-6 pt-6 text-sm text-gray-400 md:flex-row">
                  <p>© {new Date().getFullYear()} Mahidul Islam Mon. All rights reserved.</p>
                  <p>Designed & built with React and Tailwind CSS</p>
                  <a href="#home" className="hover:text-violet-400">Back to top ↑</a>
            </div>

        </footer>

    </motion.div>
    </>
  )
}

export default Footer