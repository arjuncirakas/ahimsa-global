import React from 'react'

const OurProcess = () => {
  return (
    <div className='w-full bg-white'>
      {/* Header Section */}
      <div className="w-full flex items-center justify-center pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8 md:pb-12 px-4 sm:px-6">
        <div className='text-center max-w-4xl'>
          {/* Red pill tag */}
          <div className='inline-block bg-[#FF0000] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4'>
            #Approach
          </div>
          
          {/* Main title */}
          <h1 className=' mx-auto text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-[2.5rem] font-medium text-gray-800 leading-tight w-[70%] text-center'>
            Our Process to Deliver Healthcare Solutions
          </h1>
        </div>
      </div>

      {/* Process Steps */}
      <div className='w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 md:pb-16'>
        <div className='flex flex-col sm:flex-row bg-[#F7F7F9] overflow-hidden'>
          {/* Step 1: Understand */}
          <div className='flex-1 flex flex-col items-start justify-end p-4 sm:p-5 md:p-6 min-h-[200px] sm:min-h-[250px] md:min-h-[280px] bg-[#F7F7F9] hover:bg-[#FF0000] transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-xl hover:shadow-red-500/20'>
            <div className='mb-3 sm:mb-4'>
              <img 
                src="/understand.png" 
                alt="Understand" 
                className='w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain filter brightness-0 group-hover:brightness-0 group-hover:invert transition-all duration-300'
              />
            </div>
            <div className='text-sm sm:text-base md:text-lg font-semibold text-gray-800 group-hover:text-white transition-colors duration-300'>
              Understand
            </div>
          </div>
          
          {/* Step 2: Co-Create */}
          <div className='flex-1 flex flex-col items-start justify-end p-4 sm:p-5 md:p-6 min-h-[200px] sm:min-h-[250px] md:min-h-[280px] bg-[#F7F7F9] hover:bg-[#FF0000] transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-xl hover:shadow-red-500/20'>
            <div className='mb-3 sm:mb-4'>
              <img 
                src="/cocreate.png" 
                alt="Co-Create" 
                className='w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain filter brightness-0 group-hover:brightness-0 group-hover:invert transition-all duration-300'
              />
            </div>
            <div className='text-sm sm:text-base md:text-lg font-semibold text-gray-800 group-hover:text-white transition-colors duration-300'>
              Co-Create
            </div>
          </div>
          
          {/* Step 3: Develop */}
          <div className='flex-1 flex flex-col items-start justify-end p-4 sm:p-5 md:p-6 min-h-[200px] sm:min-h-[250px] md:min-h-[280px] bg-[#F7F7F9] hover:bg-[#FF0000] transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-xl hover:shadow-red-500/20'>
            <div className='mb-3 sm:mb-4'>
              <img 
                src="/develop.png" 
                alt="Develop" 
                className='w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain filter brightness-0 group-hover:brightness-0 group-hover:invert transition-all duration-300'
              />
            </div>
            <div className='text-sm sm:text-base md:text-lg font-semibold text-gray-800 group-hover:text-white transition-colors duration-300'>
              Develop
            </div>
          </div>
          
          {/* Step 4: Measure */}
          <div className='flex-1 flex flex-col items-start justify-end p-4 sm:p-5 md:p-6 min-h-[200px] sm:min-h-[250px] md:min-h-[280px] bg-[#F7F7F9] hover:bg-[#FF0000] transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-xl hover:shadow-red-500/20'>
            <div className='mb-3 sm:mb-4'>
              <img 
                src="/measure.png" 
                alt="Measure" 
                className='w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain filter brightness-0 group-hover:brightness-0 group-hover:invert transition-all duration-300'
              />
            </div>
            <div className='text-sm sm:text-base md:text-lg font-semibold text-gray-800 group-hover:text-white transition-colors duration-300'>
              Measure
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OurProcess