import React from 'react'

const ConnectSection = () => {
  return (
    <div className="connect-main p-3">
        {/* Mobile/Tablet Background */}
        <div 
          className='w-full relative overflow-hidden rounded-[1rem] bg-black lg:hidden'
        >
          {/* Content Overlay for Mobile/Tablet */}
          <div className="relative z-10 w-full mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
            <div className="flex flex-col items-center justify-between h-full ">
              {/* Text Content */}
              <div className="flex-1 flex flex-col items-center justify-center text-white space-y-6 sm:space-y-8 text-center">
                {/* Main Text */}
                <h2 className="text-[1.5rem] leading-tight font-light">
                  Connect with us and start your digital transformation journey.
                </h2>
                
                {/* Contact Button */}
                <div className="pt-4 sm:pt-6">
                  <button className="bg-white hover:bg-gray-100 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-3 group mx-auto">
                    Contact Us
                    <svg 
                      className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M7 17L17 7M17 7H7M17 7V17" 
                      />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Bottom Image for Mobile/Tablet */}
              <div className="flex justify-center pt-4 sm:pt-6 md:pt-8">
                <img 
                  src="/connect-sec-img.png" 
                  alt="Connect section illustration" 
                  className="w-32 h-auto sm:w-40 md:w-48 opacity-80"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Background */}
        <div 
          className='w-full relative overflow-hidden bg-cover bg-center bg-no-repeat rounded-[1rem] hidden lg:block h-[70vh]'
          style={{backgroundImage: 'url(/connect-bg.png)'}}
        >
      {/* Content Overlay */}
      <div className="relative z-10 w-full mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20 lg:py-8 xl:py-12">
        <div className="flex flex-col lg:flex-row items-start justify-between">
          
          {/* Left Side - Text Content */}
          <div className=" text-white space-y-6 sm:space-y-8">
            {/* Main Text */}
            <h2 className="w-[70%] text-[3rem] leading-tight">
              Connect with us and start your digital transformation journey.
            </h2>
            
            {/* Contact Buttons - Matching other components exactly */}
            <div className="pt-4 sm:pt-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <button className="bg-white hover:bg-[#FF0000] hover:text-white px-3 sm:px-4 md:px-6 lg:px-8 h-9 sm:h-10 md:h-12 rounded-[0.2rem] text-black text-xs sm:text-sm md:text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25 flex items-center justify-center">
                  Contact Us
                </button>
                <button className="bg-white hover:bg-[#FF0000] hover:text-white w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-[0.2rem] text-black flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          
          {/* Right Side - Empty space for background image */}
          <div className="flex-1 lg:w-1/2">
            {/* Background image will show through here */}
          </div>
        </div>
      </div>
        </div>
    </div>
  )
}

export default ConnectSection