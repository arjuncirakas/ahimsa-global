import React, { useEffect, useRef, useState } from 'react'

const Weoffer = () => {
  const [visibleCards, setVisibleCards] = useState(new Set())
  const cardRefs = useRef([])

  useEffect(() => {
    const observers = []

    cardRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleCards(prev => new Set([...prev, index]))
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

  const getCardAnimation = (index) => {
    const isVisible = visibleCards.has(index)
    const isEven = index % 2 === 0
    
    return {
      opacity: isVisible ? 1 : 0,
      transform: isVisible 
        ? 'translateX(0)' 
        : `translateX(${isEven ? '-50px' : '50px'})`,
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }
  return (
    <div className='w-full bg-white'>
        {/* Header Section */}
        <div className="w-full flex items-center justify-center pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8 md:pb-12 px-4 sm:px-6">
            <div className='text-center max-w-4xl'>
                {/* Red pill tag */}
                <div className='inline-block bg-[#FF0000] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4'>
                    #We Provide
                </div>
                
                {/* Main title */}
                <h1 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-[2.5rem] font-medium text-gray-800 leading-tight'>
                    What We Offer
                </h1>
            </div>
        </div>

        {/* Cards Section */}
        <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 md:pb-16 space-y-6 sm:space-y-8'>
            
            {/* Card 1: Collaborate with Hospitals */}
            <div 
              ref={el => cardRefs.current[0] = el}
              className='w-full bg-[#F4F4FF] rounded-2xl sm:rounded-3xl overflow-hidden'
              style={getCardAnimation(0)}
            >
                <div className='flex flex-col lg:flex-row h-auto lg:h-[400px]'>
                    {/* Left Side - Text and Tags */}
                    <div className='flex-1 flex flex-col justify-center p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5 md:space-y-6 order-2 lg:order-1'>
                        <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-gray-800 leading-tight'>
                            Collaborate with Hospitals
                        </h2>
                        
                        <p className='text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed'>
                            We work closely with healthcare teams to identify real-world problems and co-create practical solutions.
                        </p>
                        
                        {/* Tags */}
                        <div className='flex gap-2 sm:gap-3 pt-1 sm:pt-2 justify-center'>
                            <span className='bg-black text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium w-32 sm:w-auto text-center flex items-center justify-center'>
                                Hospital Partnerships
                            </span>
                            <span className='bg-black text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium w-32 sm:w-auto text-center flex items-center justify-center'>
                                Clinical Collaboration
                            </span>
                        </div>
                    </div>
                    
                    {/* Right Side - Image */}
                    <div className='flex-1 h-[250px] sm:h-[300px] md:h-[350px] lg:h-full order-1 lg:order-2'>
                        <img 
                            src="/hospital collab.png" 
                            alt="Hospital Collaboration" 
                            className='w-full h-full object-cover rounded-t-2xl sm:rounded-t-3xl lg:rounded-r-3xl lg:rounded-t-none'
                        />
                    </div>
                </div>
            </div>

            {/* Card 2: Develop Custom Healthtech Products */}
            <div 
              ref={el => cardRefs.current[1] = el}
              className='w-full bg-[#F4F4FF] rounded-2xl sm:rounded-3xl overflow-hidden'
              style={getCardAnimation(1)}
            >
                <div className='flex flex-col lg:flex-row h-auto lg:h-[400px]'>
                    {/* Left Side - Image */}
                    <div className='flex-1 h-[250px] sm:h-[300px] md:h-[350px] lg:h-full order-1'>
                        <img 
                            src="/custom products.png" 
                            alt="Healthtech Development" 
                            className='w-full h-full object-cover rounded-t-2xl sm:rounded-t-3xl lg:rounded-l-3xl lg:rounded-t-none'
                        />
                    </div>
                    
                    {/* Right Side - Text and Tags */}
                    <div className='flex-1 flex flex-col justify-center p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5 md:space-y-6 order-2'>
                        <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-gray-800 leading-tight'>
                            Develop Custom Healthtech Products
                        </h2>
                        
                        <p className='text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed'>
                            Every product is designed with clinician input, ensuring it fits seamlessly into hospital workflows.
                        </p>
                        
                        {/* Tags */}
                        <div className='flex gap-2 sm:gap-3 pt-1 sm:pt-2 justify-center'>
                            <span className='bg-black text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium w-32 sm:w-auto text-center flex items-center justify-center'>
                                Custom Development
                            </span>
                            <span className='bg-black text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium w-32 sm:w-auto text-center flex items-center justify-center'>
                                Workflow Integration
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Card 3: Drive Digital Transformation */}
            <div 
              ref={el => cardRefs.current[2] = el}
              className='w-full bg-[#F4F4FF] rounded-2xl sm:rounded-3xl overflow-hidden'
              style={getCardAnimation(2)}
            >
                <div className='flex flex-col lg:flex-row h-auto lg:h-[400px]'>
                    {/* Left Side - Text and Tags */}
                    <div className='flex-1 flex flex-col justify-center p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5 md:space-y-6 order-2 lg:order-1'>
                        <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-gray-800 leading-tight'>
                            Drive Digital Transformation
                        </h2>
                        
                        <p className='text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed'>
                            From streamlining patient management to advancing remote care, our technologies improve outcomes and efficiency.
                        </p>
                        
                        {/* Tags */}
                        <div className='flex gap-2 sm:gap-3 pt-1 sm:pt-2 justify-center'>
                            <span className='bg-black text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium w-32 sm:w-auto text-center flex items-center justify-center'>
                                Digital Innovation
                            </span>
                            <span className='bg-black text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium w-32 sm:w-auto text-center flex items-center justify-center'>
                                Remote Care
                            </span>
                        </div>
                    </div>
                    
                    {/* Right Side - Image */}
                    <div className='flex-1 h-[250px] sm:h-[300px] md:h-[350px] lg:h-full order-1 lg:order-2'>
                        <img 
                            src="/digital transfermation.png" 
                            alt="Digital Transformation" 
                            className='w-full h-full object-cover rounded-t-2xl sm:rounded-t-3xl lg:rounded-r-3xl lg:rounded-t-none'
                        />
                    </div>
                </div>
            </div>

            {/* Card 4: Ensure Measurable Impact */}
            <div 
              ref={el => cardRefs.current[3] = el}
              className='w-full bg-[#F4F4FF] rounded-2xl sm:rounded-3xl overflow-hidden'
              style={getCardAnimation(3)}
            >
                <div className='flex flex-col lg:flex-row h-auto lg:h-[400px]'>
                    {/* Left Side - Image */}
                    <div className='flex-1 h-[250px] sm:h-[300px] md:h-[350px] lg:h-full order-1'>
                        <img 
                            src="/measurable impact.png" 
                            alt="Measurable Impact" 
                            className='w-full h-full object-cover rounded-t-2xl sm:rounded-t-3xl lg:rounded-l-3xl lg:rounded-t-none'
                        />
                    </div>
                    
                    {/* Right Side - Text and Tags */}
                    <div className='flex-1 flex flex-col justify-center p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5 md:space-y-6 order-2'>
                        <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-gray-800 leading-tight'>
                            Ensure Measurable Impact
                        </h2>
                        
                        <p className='text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed'>
                            We implement, track, and refine every solution to deliver clear, sustainable benefits for hospitals, clinicians, and patients.
                        </p>
                        
                        {/* Tags */}
                        <div className='flex gap-2 sm:gap-3 pt-1 sm:pt-2 justify-center'>
                            <span className='bg-black text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium w-32 sm:w-auto text-center flex items-center justify-center'>
                                Performance Tracking
                            </span>
                            <span className='bg-black text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium w-32 sm:w-auto text-center flex items-center justify-center'>
                                Sustainable Outcomes
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Weoffer