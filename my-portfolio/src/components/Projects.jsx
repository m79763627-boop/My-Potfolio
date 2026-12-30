import { projects } from '../assets/assets'
import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa'

function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 140 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      viewport={{ once: true }}
      id="Projects"
      className="scroll-mt-24 bg-dark-bg"
    >
      <div className="w-full bg-dark-bg py-7 font-primary">
        {/* heading */}
        <div className="mt-20 flex flex-col items-center justify-center">
          <h1 className="text-3xl">
            My <span className="text-blue-800">Projects</span>
          </h1>
          <p className="mt-7">Some of the things I have built</p>
        </div>

        {/* cards */}
        <div className="mx-auto mt-12 flex w-full max-w-280 flex-wrap justify-center gap-8 px-10 py-7">
          {projects.map((element) => (
            <div
              key={element.title}
              className="flex w-80 flex-col overflow-hidden rounded-2xl bg-dark-card shadow-lg transition-all duration-300 hover:-translate-y-1.5"
            >
              <img src={element.image} alt={element.title} className="h-52 w-full object-cover" />

              <div className="flex flex-1 flex-col px-6 py-5">
                <h3 className="text-2xl font-bold">{element.title}</h3>
                <p className="mt-3 text-gray-400">{element.description}</p>

                {/* icons */}
                <div className="mt-4 flex gap-3">
                  {element.icons.map((Icon, index) => (
                    <Icon key={index} className="text-2xl text-blue-800" />
                  ))}
                </div>

                {/* tech */}
                <div className="mt-4 flex flex-wrap gap-3">
                  {element.tech.map((item) => (
                    <span key={item} className="rounded-2xl bg-gray-800 px-3 py-1 text-sm">
                      {item}
                    </span>
                  ))}
                </div>

                {/* buttons */}
                <div className="mt-auto flex gap-3 pt-5">
                  <a href={element.demo} className="flex-1 rounded-lg bg-blue-600 py-2 text-center transition-all duration-300 ease-out hover:bg-blue-800">
                    View Demo
                  </a>
                  <a href={element.code} className="flex-1 rounded-lg border border-blue-800 py-2 text-center ">
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}

        </div>
           <div className="mt-8 flex justify-center">
              <button className="flex cursor-pointer items-center gap-3 rounded-lg border border-blue-800 px-6 py-3">
                View More Projects <FaArrowRight />
              </button>
            </div>
      </div>
    </motion.div>
  )
}

export default Projects