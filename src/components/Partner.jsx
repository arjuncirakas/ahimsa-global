import React, { useEffect, useRef, useState } from 'react'

const Partner = () => {
  const [visibleSections, setVisibleSections] = useState(new Set())
  const sectionRefs = useRef([])

  useEffect(() => {
    const observers = []

    sectionRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleSections(prev => new Set([...prev, index]))
              }
            })
          },
          {
            threshold: 0.2,
            rootMargin: '50px'
          }
        )
        observer.observe(ref)
        observers.push(observer)
      }
    })

    return () => {
      observers.forEach(observer => observer.disconnect())
    }
  }, [])

  const getSectionAnimation = (index) => {
    const isVisible = visibleSections.has(index)
    
    // Different animation styles for different sections
    let transformStyle = ''
    if (index === 0) {
      // Main content section - fade in from left
      transformStyle = isVisible ? 'translateX(0)' : 'translateX(-50px)'
    } else if (index === 1) {
      // Logo section - fade in from right
      transformStyle = isVisible ? 'translateX(0)' : 'translateX(50px)'
    } else {
      // Statistics cards - fade in from bottom
      transformStyle = isVisible ? 'translateY(0)' : 'translateY(30px)'
    }
    
    return {
      opacity: isVisible ? 1 : 0,
      transform: transformStyle,
      transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.2}s`
    }
  }

  const getCardAnimation = (cardIndex) => {
    const isVisible = visibleSections.has(2) // Statistics section
    const delay = cardIndex * 0.15
    
    return {
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`
    }
  }
  return (
    <div className='w-full p-2 sm:p-3 overflow-hidden'>
      {/* Top Section - Text Content and Logo */}
      <div className='w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 pt-6 sm:pt-8 md:pt-12 lg:pt-16 pb-6 sm:pb-8 md:pb-12 lg:pb-16 bg-black rounded-[1rem]'>
        <div className='flex flex-col lg:flex-row items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12'>
          {/* Left Side - Text Content */}
          <div 
            ref={el => sectionRefs.current[0] = el}
            className='flex-1 lg:w-1/2 space-y-3 sm:space-y-4 md:space-y-6'
            style={getSectionAnimation(0)}
          >
            {/* Red Tag */}
            <div className='inline-block bg-[#FF0000] text-white px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs sm:text-sm md:text-base font-medium'>
              #Why Us
            </div>
            
            {/* Main Heading */}
            <h1 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-medium text-white leading-tight'>
              Why Partner<br />With Us
            </h1>
            
            {/* Description */}
            <p className='text-sm sm:text-base md:text-lg lg:text-xl text-white leading-relaxed max-w-2xl'>
              We partner with hospitals to co-create solutions for real healthcare challenges. Our approach puts your needs and patient care first, driving innovation and efficiency. Choose Ahimsa Global to make a lasting impact in your hospital's journey.
            </p>
            
            {/* Action Buttons */}
            <div className='flex items-center gap-2 sm:gap-3 pt-3 sm:pt-4 md:pt-6'>
              <button className='bg-white px-3 sm:px-4 md:px-6 lg:px-8 h-9 sm:h-10 md:h-12 rounded-[0.2rem] text-black text-xs sm:text-sm md:text-base font-medium flex items-center justify-center'>
                Contact Us
              </button>
              <button className='bg-white w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-[0.2rem] text-black flex items-center justify-center'>
                <svg className='w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 17L17 7M17 7H7M17 7V17' />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Right Side - Logo */}
          <div 
            ref={el => sectionRefs.current[1] = el}
            className='flex-1 lg:w-1/2 flex items-center justify-center lg:justify-end'
            style={getSectionAnimation(1)}
          >
            <div className='w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-lg'>
              <img 
                src="/partner.png" 
                alt="Ahimsa Global Logo" 
                className='w-full h-auto object-contain'
              />
            </div>
          </div>
        </div>

        {/* Bottom Section - Statistics Cards */}
      <div 
        ref={el => sectionRefs.current[2] = el}
        className='w-full mx-auto mt-12 sm:mt-14 md:mt-16'
        style={getSectionAnimation(2)}
      >
        <div className='grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8'>
            {/* Card 1 - Gold/Orange */}
            <div 
              className='bg-[#DBAD49] rounded-lg p-4 sm:p-5 md:p-6 text-left'
              style={getCardAnimation(0)}
            >
              <div className='text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-2 sm:mb-3'>
                75%
              </div>
              <p className='text-xs sm:text-sm md:text-base text-black leading-relaxed'>
                Hospitals adopting AI-powered scheduling see a 30% reduction in patient wait times.
              </p>
            </div>

            {/* Card 2 - White with Border */}
            <div 
              className='bg-white rounded-lg p-4 sm:p-5 md:p-6 text-left border border-gray-200'
              style={getCardAnimation(1)}
            >
              <div className='text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-2 sm:mb-3'>
                92%
              </div>
              <p className='text-xs sm:text-sm md:text-base text-black leading-relaxed'>
                AI-driven diagnostics achieve up to 92% accuracy, improving faster disease detection.
              </p>
            </div>

            {/* Card 3 - Teal/Green */}
            <div 
              className='bg-[#05F0AE] rounded-lg p-4 sm:p-5 md:p-6 text-left'
              style={getCardAnimation(2)}
            >
              <div className='text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-2 sm:mb-3'>
                80%
              </div>
              <p className='text-xs sm:text-sm md:text-base text-black leading-relaxed'>
                80% of hospitals report streamlined operations via automated patient management systems.
              </p>
            </div>
        </div>
      </div>
      </div>

      
    </div>
  )
}

export default Partner