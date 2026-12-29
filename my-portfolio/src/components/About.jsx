import React from 'react'
import { motion } from 'motion/react' 
import { assets } from '../assets/assets'
import { FaRegLightbulb ,FaPaintbrush , FaCode } from "react-icons/fa6";

function About() {
  return (
   <>
   <motion.div
    initial={{ opacity: 0, y: 360 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: "easeOut" }}
    viewport={{ once: true }}
    id="About"
    className="h-auto w-auto bg-dark-bg">
        {/* Mahin div  */}
        <div className='contenar px-8 py-4 mx-auto'>
            {/* Hader div */}
            <div className='flex items-center justify-center font-primary mt-18'>
                {/* tetx div */}
                <div className='flex flex-col  items-center'>
                    {/* hading tetx */}
                <span className='text-3xl mb-4 font-bold'>About <span className='text-blue-900'>Me</span></span>
                {/* prageape text */}
                <p className='text-gray-400'>Get to know more about my background and passion</p>
                </div>
            </div>

            {/* hader end */}

            {/* img and informison */}

            <div className=" w-[80%] h-auto my-16 py-8  mx-auto">

                <div className='flex items-center gap-12 w-full h-full '>
                        {/* img */}
                    <div className='w-1/2 h-250 rounded-2xl'>
                    <div className='w-auto h-auto rounded-2xl'>
                        <img src={assets.profileImg} alt="" className='w-full h-full object-contain rounded-2xl' />
                    </div>
                    </div>

                    {/* tetx */}
                    <div className=' w-1/2 h-250 '>
                    {/* tetx div hading*/}
                    <div className='font-primary py-5 flex flex-col gap-10 tracking-wider'>
                        <h1 className='text-2xl text-blue-800 font-bold'>My Journey</h1>
                        <p className='text[18px] text-gray-400'>I'm a passionate full-stack developer with over 5 years of experience creating digital solutions for businesses around the world. My journey started with basic HTML/CSS websites and has evolved into building complex web applications with modern frameworks.</p>
                        <p className='text[18px] text-gray-400'> When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through tech blogs and tutorials. I believe in continuous learning and pushing the boundaries of what's possible on the web.</p>
                    </div>

                        <div className='w-auto h-auto py-5  flex flex-row gap-4 flex-wrap font-primary'>
                            <div className='w-85 h-60 bg-gray-800 rounded-2xl backdrop-blur-3xl shadow-lg transition-all duration-200 ease-out hover:translate-y-[-5px] cursor-pointer py-7 px-6'><FaRegLightbulb className='text-5xl text-blue-800 '/> <h1 className='my-3 text-2xl font-bold'>Innovative</h1><p className='text-gray-400'>I love creating unique solutions to complex problems with cutting-edge technologies.</p></div>


                            <div className='w-85 h-60 bg-gray-800 rounded-2xl backdrop-blur-3xl shadow-lg transition-all duration-200 ease-out hover:translate-y-[-5px] cursor-pointer py-7 px-6'><FaPaintbrush className='text-5xl text-blue-800 '/> <h1 className='my-3 text-2xl font-bold'>Design Oriented</h1><p className='text-gray-400'>Beautiful design and user experience are at the heart of everything I create.</p></div>

                            <div className='w-85 h-60 bg-gray-800 rounded-2xl backdrop-blur-3xl shadow-lg transition-all duration-200 ease-out hover:translate-y-[-5px] cursor-pointer py-7 px-6'><FaCode ntbrush className='text-5xl text-blue-800 '/> <h1 className='my-3 text-2xl font-bold'>Clean Code</h1><p className='text-gray-400'>I write maintainable, efficient code following best practices and modern patterns.</p></div>

                            
                        </div>

                    </div>


                </div>

            </div>

            

        </div>
    

  </motion.div>
   </>
  )
}

export default About