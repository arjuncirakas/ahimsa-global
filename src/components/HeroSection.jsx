import React from 'react'
import { motion } from 'framer-motion'
import Navbar from './Navbar'

const HeroSection = () => {
  // Animation variants for text content only
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.4,
        delayChildren: 0.3
      }
    }
  }

  const bannerVariants = {
    hidden: { 
      y: 60,
      opacity: 0,
      scale: 0.95
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        type: "spring",
        stiffness: 120,
        damping: 15
      }
    }
  }

  const headlineVariants = {
    hidden: { 
      y: 100,
      opacity: 0 
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  }

  const wordVariants = {
    hidden: { 
      y: 40,
      opacity: 0,
      rotateX: -15
    },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.7,
        delay: i * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    })
  }

  const navbarVariants = {
    hidden: { 
      y: -30,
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

  // Split headline into words for staggered animation
  const headlineWords = "Empowering Healthcare Through Digital Innovation".split(" ")

  return (
    <div className='w-full h-screen p-1 sm:p-2 lg:p-3'>
        <div className="main w-full h-full bg-cover bg-center bg-no-repeat rounded-[0.5rem] sm:rounded-[0.75rem] lg:rounded-[1rem] flex flex-col justify-between" style={{backgroundImage: 'url(/hero-img.png)'}}>

            {/* navbar with entrance animation */}
            <motion.div
              variants={navbarVariants}
              initial="hidden"
              animate="visible"
            >
              <Navbar/>
            </motion.div>
            
            {/* Hero text content with staggered animations */}
            <motion.div 
              className="p-4 sm:p-6 lg:p-8 text-white flex-1 flex flex-col justify-center mt-[10vh] sm:mt-[15vh] lg:mt-[20vh]"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
                {/* Banner text with enhanced styling and animations */}
                <motion.div 
                  className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 sm:px-4 sm:py-2 mb-3 sm:mb-4 inline-block w-fit border border-white/20 shadow-lg"
                  variants={bannerVariants}
                >
                  <motion.p 
                    className="text-[1rem] sm:text-[1.25rem] lg:text-[1.5rem] sec-text italic"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  >
                    Transforming Healthcare Together
                  </motion.p>
                </motion.div>
                
                {/* Main headline with word-by-word animation */}
                <motion.h1 
                  className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[4rem] w-full sm:w-[80%] md:w-[70%] lg:w-[60%] leading-tight"
                  variants={headlineVariants}
                >
                  {headlineWords.map((word, index) => (
                    <motion.span
                      key={index}
                      custom={index}
                      variants={wordVariants}
                      className="inline-block mr-2 sm:mr-3"
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h1>

                {/* Subtle decorative elements */}
                <motion.div
                  className="absolute top-1/3 right-1/4 w-1 h-1 bg-white/40 rounded-full"
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.4, 0.8, 0.4]
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div
                  className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-white/30 rounded-full"
                  animate={{
                    y: [0, -15, 0],
                    opacity: [0.3, 0.7, 0.3]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.2
                  }}
                />
            </motion.div>
        </div>
    </div>
  )
}

export default HeroSection