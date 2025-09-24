import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  // Animation variants
  const titleVariants = {
    hidden: { 
      y: 60,
      opacity: 0 
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const leftContentVariants = {
    hidden: { 
      x: -80,
      opacity: 0 
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  const rightContentVariants = {
    hidden: { 
      x: 80,
      opacity: 0 
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  const itemVariants = {
    hidden: { 
      y: 40,
      opacity: 0 
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  const imageVariants = {
    hidden: { 
      scale: 0.9,
      opacity: 0 
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  const captionVariants = {
    hidden: { 
      y: 20,
      opacity: 0 
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        delay: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  return (
    <div className='w-full bg-white'>
        {/* Top Title Section - Responsive */}
        <motion.div 
          className="top-textsection w-full flex items-center justify-center pt-8 sm:pt-12 md:pt-16 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6"
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
            <motion.h1 
              className='w-full sm:w-[80%] md:w-[70%] lg:w-[60%] xl:w-[40%] text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[2.5rem] text-center leading-tight'
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
                Prioritizing excellence, <span className='text-[#979797]'>we earn community trust</span>.
            </motion.h1>
        </motion.div>
        
        {/* Main Content Section - Responsive */}
        <motion.div 
          className='w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-8 sm:pb-12 md:pb-16'
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
            <div className='flex flex-col lg:flex-row gap-8 sm:gap-10 md:gap-12 items-start'>
                {/* Left Section - Text Content - Responsive */}
                <motion.div 
                  className='flex-1 lg:w-1/2 space-y-4 sm:space-y-5 md:space-y-6'
                  variants={leftContentVariants}
                >
                    {/* Innovation Tag */}
                    <motion.div 
                      className='inline-block bg-[#FF0000] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium'
                      variants={itemVariants}
                    >
                        #Innovation
                    </motion.div>
                    
                    {/* Main Heading - Responsive */}
                    <motion.h2 
                      className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[2.5rem] font-medium text-gray-800 leading-tight'
                      variants={itemVariants}
                    >
                        Innovation Rooted in Hospital Collaboration
                    </motion.h2>
                    
                    {/* Paragraphs - Responsive */}
                    <motion.div 
                      className='space-y-3 sm:space-y-4 text-base sm:text-lg md:text-xl lg:text-[1.2rem] text-gray-700 leading-relaxed'
                      variants={itemVariants}
                    >
                        <motion.p variants={itemVariants}>
                            At Ahimsa Global, we believe meaningful healthcare innovation starts with listening. We work directly with hospitals and clinicians
                        </motion.p>
                        <motion.p variants={itemVariants}>
                            So every product delivers practical value and measurable impact.
                        </motion.p>
                    </motion.div>
                    
                    {/* Contact Button - Responsive */}
                    <motion.div 
                      className='flex items-center gap-1 sm:gap-2 pt-3 sm:pt-4'
                      variants={itemVariants}
                    >
                        <button className='bg-black hover:bg-[#FF0000] px-4 sm:px-5 md:px-6 h-8 sm:h-9 md:h-10 rounded-[0.2rem] text-white text-sm sm:text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25 flex items-center justify-center'>
                            Contact Us
                        </button>
                        <button className='bg-black hover:bg-[#FF0000] w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-[0.2rem] text-white flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25'>
                            <svg className='w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 17L17 7M17 7H7M17 7V17' />
                            </svg>
                        </button>
                    </motion.div>
                </motion.div>
                
                {/* Right Section - Images - Responsive */}
                <motion.div 
                  className='flex-1 lg:w-1/2 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start w-full mt-8 lg:mt-0'
                  variants={rightContentVariants}
                >
                    {/* Large Image - Responsive */}
                    <motion.div 
                      className='relative w-full sm:flex-1'
                      variants={imageVariants}
                    >
                        <img 
                          src="/about (1).png" 
                          alt="Empowering Indigenous Communities" 
                          className='w-full h-[200px] sm:h-auto object-cover rounded-lg'
                        />
                        <motion.div 
                          className='absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white text-sm sm:text-base md:text-lg'
                          variants={captionVariants}
                        >
                            Empowering Indigenous Communities
                        </motion.div>
                    </motion.div>
                    
                    {/* Two Smaller Images - Responsive */}
                    <motion.div 
                      className='flex flex-row sm:flex-col gap-3 sm:gap-4 w-full sm:flex-1'
                      variants={containerVariants}
                    >
                        <motion.div 
                          className='relative w-1/2 sm:w-full'
                          variants={imageVariants}
                        >
                            <img 
                              src="/about (2).png" 
                              alt="Community Workshop" 
                              className='w-full h-[200px] sm:h-auto object-cover rounded-lg'
                            />
                            <motion.div 
                              className='absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white text-sm sm:text-base md:text-lg'
                              variants={captionVariants}
                            >
                                Reducing Health Inequities
                            </motion.div>
                        </motion.div>
                        <motion.div 
                          className='relative w-1/2 sm:w-full'
                          variants={imageVariants}
                        >
                            <img 
                              src="/about (3).png" 
                              alt="Community Meeting" 
                              className='w-full h-[200px] sm:h-auto object-cover rounded-lg'
                            />
                            <motion.div 
                              className='absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white text-sm sm:text-base md:text-lg'
                              variants={captionVariants}
                            >
                                Bridging Gaps with Digital Solutions
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    </div>
  )
}

export default About