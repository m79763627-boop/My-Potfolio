import React from 'react'
import { workData } from '../assets/assets'
import { motion } from 'motion/react'

function Experiences() {
  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 120 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      viewport={{ once: true }}
      id="Experiences"
      className="scroll mt-32 bg-dark-bg"
    >
          <div className='flex items-center justify-center'>
            <h1 className='text-3xl font-bold '>Work <span className='text-blue-800'>Experience</span></h1>
          </div>
        <div className="max-w-3xl mx-auto space-y-14 p-4">
      {workData.map((item) => (
        <div key={item.role} className="relative pl-[72px]">
          {/* গোল বিন্দু */}
          <div className="absolute left-4 top-0 w-6 h-6 rounded-full bg-violet-500" />

          {/* লাঠির মতো লাইন */}
          <div className="absolute left-[27px] top-3 bottom-0 w-0.5 bg-violet-500" />

          {/* কার্ড */}
          <div className="bg-neutral-800 rounded-2xl p-6 text-white">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="text-xl font-bold">{item.role}</h3>
              <span className="px-3 py-1 rounded-full text-sm bg-violet-500/20 text-violet-400">
                {item.duration}
              </span>
            </div>
            <p className="text-gray-400">{item.company}</p>
            <p className="mt-2 text-gray-300">{item.description}</p>
          </div>
        </div>
      ))}
    </div>    
    </motion.div>
    </>
  )
}

export default Experiences