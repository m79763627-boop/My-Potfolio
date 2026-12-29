import React from 'react'
import { motion } from 'motion/react' 
import { FaReact , FaDatabase } from "react-icons/fa6";
import { FaServer , FaTools} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { IoCloudy } from "react-icons/io5";

function Skills() {
  return (
   <>
    <motion.div
        initial={{ opacity: 0, y: 360 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        id="About"
        className="h-auto w-auto bg-dark-bg">
            {/* body div */}
            <div className='bg-dark-bg py-7 w-full h-auto font-primary'>
                {/* hadin div */}
                <div className='font-primary flex flex-col items-center justify-center mt-20'>

                    <h1 className='text-3xl'>My<span className='text-blue-800'>Skills</span></h1>
                    <p className='mt-7'>Technologies I work with to bring ideas to life</p>
                </div>

                    <div className="content w-280 h-170 flex gap-8 mx-auto  py-7 px-10 justify-center flex-wrap mt-24 ">

                        <div className='bg-dark-card w-72 h-72 rounded-2xl shadow-lg transition-all duration-300 hover:translate-y-[-6px] cursor-pointer px-8 py-5 font-primary'>

                          <div className='flex items-center  gap-3 text-2xl'>
                              <FaReact className='text-5xl text-blue-800'/>  
                             <div className='flex flex-col font-bold'>
                                 <div>Frontend</div>
                              <div>Development</div>
                             </div>
                          </div>
                          <p className='mt-4 text-gray-400'>Building responsive and interactive user interfaces with modern frameworks.</p>
                             <div className='h-auto w-full mt-3 flex gap-3 flex-wrap'>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>React</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Vue.js</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Angular</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>TypeScript</div>
                                
                            </div>
                        </div>
                       






                        <div className='bg-dark-card w-72 h-72 rounded-2xl shadow-lg transition-all duration-300 hover:translate-y-[-6px] cursor-pointer px-8 py-5'>

                            <div className='flex items-center  gap-3 text-2xl'>
                              <FaServer className='text-5xl text-blue-800'/>  
                             <div className='flex flex-col font-bold'>
                                 <div>Backend</div>
                              <div>Development</div>
                             </div>
                          </div>
                          <p className='mt-4 text-gray-400'>Creating robust server-side applications and RESTful APIs.</p>
                             <div className='h-auto w-full mt-3 flex gap-3 flex-wrap'>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Node.js</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Expressjs</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Django</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Laravel</div>
                                
                            </div>

                        </div>






                        <div className='bg-dark-card w-72 h-72 rounded-2xl shadow-lg transition-all duration-300 hover:translate-y-[-6px] cursor-pointer px-8 py-5'>

                            <div className='flex items-center  gap-3 text-2xl'>
                              <FaDatabase className='text-5xl text-blue-800'/>  
                             <div className='flex flex-col font-bold'>
                                 <div>Database</div>
                              <div>Management</div>
                             </div>
                          </div>
                          <p className='mt-4 text-gray-400'>Designing and optimizing databases for performance and scalability..</p>
                             <div className='h-auto w-full mt-3 flex gap-3 flex-wrap'>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>MongoDB</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>PostgreSQL</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>MySQL</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Firebase</div>
                                
                            </div>  

                            



                        </div>


                        <div className='bg-dark-card w-72 h-72 rounded-2xl shadow-lg transition-all duration-300 hover:translate-y-[-6px] cursor-pointer px-8 py-5'>


                        <div className='flex items-center  gap-3 text-[20px]'>
                              <IoCloudy className='text-5xl text-blue-800'/>  
                             <div className='flex flex-col font-bold'>
                                 <div>Cloud & DevOps</div>
                             </div>
                          </div>
                          <p className='mt-4 text-gray-400'>Deploying and managing applications in cloud environments.</p>
                             <div className='h-auto w-full mt-3 flex gap-3 flex-wrap'>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>AWS</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Docker</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Kubernetes</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>CI/CD</div>
                                
                            </div>  






                        </div>



                        <div className='bg-dark-card w-72 h-72 rounded-2xl shadow-lg transition-all duration-300 hover:translate-y-[-6px] cursor-pointer px-8 py-5'>
                        
                        <div className='flex items-center  gap-3 text-2xl'>
                              <MdPhoneIphone className='text-5xl text-blue-800'/>  
                             <div className='flex flex-col font-bold'>
                                 <div>Mobile</div>
                              <div>Development</div>
                             </div>
                          </div>
                          <p className='mt-4 text-gray-400'>Building cross-platform mobile applications with modern tools.</p>
                             <div className='h-auto w-full mt-3 flex gap-3 flex-wrap'>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>React Native</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Flutter</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Ionic</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Swift</div>
                                
                            </div>  





                        </div>



                        
                        <div className='bg-dark-card w-72 h-72 rounded-2xl shadow-lg transition-all duration-300 hover:translate-y-[-6px] cursor-pointer px-8 py-5'>


                            <div className='flex items-center  gap-3 text-[18px]'>
                              <FaTools className='text-5xl text-blue-800'/>  
                             <div className='flex flex-col font-bold'>
                                 <div>Tools & Technologies</div>
                             </div>
                          </div>
                          <p className='mt-4 text-gray-400'>Essential tools and technologies I use in my development workflow.</p>
                             <div className='h-auto w-full mt-3 flex gap-3 flex-wrap'>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Git & GitHub</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Webpack</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Figma</div>
                                <div className=' py-1 px-2 bg-gray-800 rounded-2xl'>Jest</div>
                                
                            </div>  


                        </div>
                    </div>

            </div>

        </motion.div>
   
   </>
  )
}

export default Skills