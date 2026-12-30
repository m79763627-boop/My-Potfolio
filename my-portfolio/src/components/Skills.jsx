import React from 'react'
import { motion } from 'motion/react'
import { FaReact, FaDatabase } from 'react-icons/fa6'
import { FaServer, FaTools } from 'react-icons/fa'
import { MdPhoneIphone } from 'react-icons/md'
import { IoCloudy } from 'react-icons/io5'

const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    desc: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['React', 'Vue.js', 'Angular', 'TypeScript'],
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    desc: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express.js', 'Django', 'Laravel'],
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    desc: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase'],
  },
  {
    title: 'Cloud & DevOps',
    icon: IoCloudy,
    desc: 'Deploying and managing applications in cloud environments.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
  },
  {
    title: 'Mobile Development',
    icon: MdPhoneIphone,
    desc: 'Building cross-platform mobile applications with modern tools.',
    tags: ['React Native', 'Flutter', 'Ionic', 'Swift'],
  },
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    desc: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'Webpack', 'Figma', 'Jest'],
  },
]

function Skills() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 360 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      viewport={{ once: true }}
      id="Skills"
      className="scroll-mt-24 bg-dark-bg"
    >
      <div className="w-full bg-dark-bg py-7 font-primary">
        {/* heading */}
        <div className="mt-20 flex flex-col items-center justify-center">
          <h1 className="text-3xl">
            My <span className="text-blue-800">Skills</span>
          </h1>
          <p className="mt-7">Technologies I work with to bring ideas to life</p>
        </div>

        {/* cards */}
        <div className="mx-auto mt-12 flex w-full max-w-280 flex-wrap justify-center gap-8 px-10 py-7">
          {skills.map((element) => (
            <div
              key={element.title}
              className="min-h-72 w-72 cursor-pointer rounded-2xl bg-dark-card px-8 py-5 shadow-lg transition-all duration-300 hover:translate-y-[-6px]"
            >
              <div className="flex items-center gap-3">
                <element.icon className="shrink-0 text-5xl text-blue-800" />
                <h3 className="text-2xl font-bold">{element.title}</h3>
              </div>

              <p className="mt-4 text-gray-400">{element.desc}</p>

              <div className="mt-3 flex flex-wrap gap-3">
                {element.tags.map((tag) => (
                  <div key={tag} className="rounded-2xl bg-gray-800 px-2 py-1">
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Skills