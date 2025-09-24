import React, { useEffect, useRef, useState } from 'react'

const Differece = () => {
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
    
    // Different animation styles for different card positions
    let transformStyle = ''
    if (index === 0) {
      // Title section - fade in from top
      transformStyle = isVisible ? 'translateY(0)' : 'translateY(-30px)'
    } else if (index === 1 || index === 2) {
      // First row cards - slide in from right
      transformStyle = isVisible ? 'translateX(0)' : 'translateX(50px)'
    } else if (index === 3) {
      // Card 03 - slide in from left
      transformStyle = isVisible ? 'translateX(0)' : 'translateX(-50px)'
    } else {
      // Cards 04-05 - slide in from right
      transformStyle = isVisible ? 'translateX(0)' : 'translateX(50px)'
    }
    
    return {
      opacity: isVisible ? 1 : 0,
      transform: transformStyle,
      transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
    }
  }
  const differenceCards = [
    {
      id: 1,
      image: "/difference1.png",
      title: "Listening First",
      description: "We begin by understanding the unique needs and challenges of each hospital."
    },
    {
      id: 2,
      image: "/difference2.png",
      title: "Co-Creating Solutions",
      description: "Working side-by-side with healthcare teams, we build products that solve real problems"
    },
    {
      id: 3,
      image: "/difference3.png",
      title: "Security & Compliance",
      description: "We prioritize data safety, regulatory compliance, and ethical practices in every solution we deliver"
    },
    {
      id: 4,
      image: "/difference4.png",
      title: "Digital Transformation",
      description: "Our technologies help hospitals work smarter, manage patients better, and deliver care beyond their walls."
    },
    {
      id: 5,
      image: "/difference5.png",
      title: "Improving outcomes.",
      description: "We update our products based on feedback for lasting improvements."
    }
  ]

  return (
    <div className="main-section p-3 overflow-hidden">
        <section className="bg-gray-900 lg:py-20 py-10 px-4 sm:px-6 lg:px-8 rounded-[1rem]">
      <div className=" mx-auto">
        <div className="space-y-8">
          {/* First row - Title and 2 cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left side - Title section */}
            <div 
              ref={el => cardRefs.current[0] = el}
              className="space-y-6 text-center lg:text-left"
              style={getCardAnimation(0)}
            >
              {/* Red tag */}
              <div className="inline-block">
                <span className="bg-[#FF0000] text-white px-4 py-2 rounded-lg text-sm font-medium">
                  #Difference
                </span>
              </div>
              
              {/* Main title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-white leading-tight">
                How We Make a Difference
              </h2>
            </div>

            {/* Right side - First 2 cards */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                ref={el => cardRefs.current[1] = el}
                className=" rounded-2xl p-4 border border-transparent hover:border-gray-400 transition-all duration-300"
                style={getCardAnimation(1)}
              >
                <div className="mb-4">
                  <img 
                    src="/difference1.png" 
                    alt="Listening First"
                    className="w-full h-40 sm:h-44 lg:h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-3">
                  <span className="inline-flex bg-[#F1C44B] text-black w-16 h-8 rounded-lg items-center justify-center text-sm font-medium">
                    01
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-[2rem] text-white">
                    Listening First
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base lg:text-[1rem] leading-relaxed">
                    We begin by understanding the unique needs and challenges of each hospital.
                  </p>
                </div>
              </div>

              <div 
                ref={el => cardRefs.current[2] = el}
                className=" rounded-2xl p-4 border border-transparent hover:border-gray-400 transition-all duration-300"
                style={getCardAnimation(2)}
              >
                <div className="mb-4">
                  <img 
                    src="/difference2.png" 
                    alt="Co-Creating Solutions"
                    className="w-full h-40 sm:h-44 lg:h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-3">
                  <span className="inline-flex bg-[#F1C44B] text-black w-16 h-8 rounded-lg items-center justify-center text-sm font-medium">
                    02
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-[2rem] text-white">
                    Co-Creating Solutions
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base lg:text-[1rem] leading-relaxed">
                    Working side-by-side with healthcare teams, we build products that solve real problems
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Second row - Card 03 below title, Cards 04-05 below cards 01-02 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Card 03 below title */}
            <div 
              ref={el => cardRefs.current[3] = el}
              className=" rounded-2xl p-4 border border-transparent hover:border-gray-400 transition-all duration-300"
              style={getCardAnimation(3)}
            >
              <div className="mb-4">
                <img 
                  src="/difference3.png" 
                  alt="Security & Compliance"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-3">
                <span className="inline-flex bg-[#F1C44B] text-black w-16 h-8 rounded-lg items-center justify-center text-sm font-medium">
                  03
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-[2rem] text-white">
                  Security & Compliance
                </h3>
                <p className="text-gray-300 text-sm sm:text-base lg:text-[1rem] leading-relaxed">
                  We prioritize data safety, regulatory compliance, and ethical practices in every solution we deliver
                </p>
              </div>
            </div>

            {/* Cards 04-05 below cards 01-02 */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                ref={el => cardRefs.current[4] = el}
                className=" rounded-2xl p-4 border border-transparent hover:border-gray-400 transition-all duration-300"
                style={getCardAnimation(4)}
              >
                <div className="mb-4">
                  <img 
                    src="/difference4.png" 
                    alt="Digital Transformation"
                    className="w-full h-40 sm:h-44 lg:h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-3">
                  <span className="inline-flex bg-[#F1C44B] text-black w-16 h-8 rounded-lg items-center justify-center text-sm font-medium">
                    04
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-[2rem] text-white">
                    Digital Transformation
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base lg:text-[1rem] leading-relaxed">
                    Our technologies help hospitals work smarter, manage patients better, and deliver care beyond their walls.
                  </p>
                </div>
              </div>

              <div 
                ref={el => cardRefs.current[5] = el}
                className=" rounded-2xl p-4 border border-transparent hover:border-gray-400 transition-all duration-300"
                style={getCardAnimation(5)}
              >
                <div className="mb-4">
                  <img 
                    src="/difference5.png" 
                    alt="Improving outcomes"
                    className="w-full h-40 sm:h-44 lg:h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-3">
                  <span className="inline-flex bg-[#F1C44B] text-black w-16 h-8 rounded-lg items-center justify-center text-sm font-medium">
                    05
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-[2rem] text-white">
                    Improving outcomes.
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base lg:text-[1rem] leading-relaxed">
                    We update our products based on feedback for lasting improvements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Differece