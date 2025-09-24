import React, { useEffect, useRef, useState } from 'react'

const Footer = () => {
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
            threshold: 0.3,
            rootMargin: '100px'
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
      // Logo section - fade in from left
      transformStyle = isVisible ? 'translateX(0)' : 'translateX(-40px)'
    } else if (index === 1) {
      // Tagline section - fade in from right
      transformStyle = isVisible ? 'translateX(0)' : 'translateX(40px)'
    } else {
      // Bottom section - fade in from bottom
      transformStyle = isVisible ? 'translateY(0)' : 'translateY(30px)'
    }
    
    return {
      opacity: isVisible ? 1 : 0,
      transform: transformStyle,
      transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.2}s`
    }
  }

  const getSocialIconAnimation = (iconIndex) => {
    const isVisible = visibleSections.has(2) // Bottom section
    const delay = iconIndex * 0.1
    
    return {
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`
    }
  }
  return (
    <footer className="w-full bg-white overflow-hidden">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 md:pt-16 pb-5">
        
        {/* Top Section - Logo/Name and Tagline */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 mb-8">
          
          {/* Left Section - Logo and Company Name */}
          <div 
            ref={el => sectionRefs.current[0] = el}
            className="flex-shrink-0"
            style={getSectionAnimation(0)}
          >
            <div className="flex flex-col items-start">
              <img 
                src="/footer logo.png" 
                alt="Ahimsa Global Logo" 
                className="w-[5rem] mb-2"
              />
            </div>
          </div>
          
          {/* Right Section - Tagline */}
          <div 
            ref={el => sectionRefs.current[1] = el}
            className="flex-1 lg:text-right"
            style={getSectionAnimation(1)}
          >
            <div className="space-y-1">
              <p className="text-lg sm:text-xl lg:text-2xl font-medium text-black leading-tight">
                Collaborative Health Technology, Proven
              </p>
              <p className="text-lg sm:text-xl lg:text-2xl font-medium text-black leading-tight lg:ml-8">
                Impact, Trusted Partnerships
              </p>
            </div>
          </div>
        </div>
        
        {/* Bottom Row - Privacy Policy, Copyright, Social Icons */}
        <div 
          ref={el => sectionRefs.current[2] = el}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-200"
          style={getSectionAnimation(2)}
        >
          
          {/* Left - Privacy Policy */}
          <div className="order-1 sm:order-1">
            <a 
              href="#" 
              className="text-[#FF0000] font-medium text-sm sm:text-base"
            >
              Privacy Policy
            </a>
          </div>
          
          {/* Center - Copyright */}
          <div className="order-2 sm:order-2 text-center">
            <p className="text-[#FF0000] text-sm sm:text-base font-medium">
              Copyright © 2025 Ahimsa Global. All rights reserved.
            </p>
          </div>
          
          {/* Right - Social Media Icons */}
          <div className="order-3 sm:order-3 flex items-center gap-3">
            {/* LinkedIn */}
            <a 
              href="#" 
              className="w-6 h-6 sm:w-8 sm:h-8"
              aria-label="LinkedIn"
              style={getSocialIconAnimation(0)}
            >
              <img 
                src="/LinkedIn.png" 
                alt="LinkedIn" 
                className="w-full h-full object-contain"
              />
            </a>
            
            {/* Facebook */}
            <a 
              href="#" 
              className="w-6 h-6 sm:w-8 sm:h-8"
              aria-label="Facebook"
              style={getSocialIconAnimation(1)}
            >
              <img 
                src="/Facebook.png" 
                alt="Facebook" 
                className="w-full h-full object-contain"
              />
            </a>
            
            {/* Instagram */}
            <a 
              href="#" 
              className="w-6 h-6 sm:w-8 sm:h-8"
              aria-label="Instagram"
              style={getSocialIconAnimation(2)}
            >
              <img 
                src="/Instagram.png" 
                alt="Instagram" 
                className="w-full h-full object-contain"
              />
            </a>
            
            {/* X (Twitter) */}
            <a 
              href="#" 
              className="w-6 h-6 sm:w-8 sm:h-8"
              aria-label="X (Twitter)"
              style={getSocialIconAnimation(3)}
            >
              <img 
                src="/X.png" 
                alt="X (Twitter)" 
                className="w-full h-full object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer