import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoArrowUpRight } from "react-icons/go";
import { BsArrowUpRightCircle } from "react-icons/bs";

const Products = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const productRefs = useRef([]);

  const handleMouseMove = (e, index) => {
    const rect = productRefs.current[index]?.getBoundingClientRect();
    if (rect) {
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  const products = [
    { 
      name: 'Data Vault for Health', 
      logo: 'DataVault',
      color: 'bg-blue-600'
    },
    { 
      name: 'DictateMed', 
      logo: 'DictateMed',
      color: 'bg-red-700'
    },
    { 
      name: 'Waitlist Management Tool', 
      logo: 'WaitlistTool',
      color: 'bg-green-600'
    },
    { 
      name: 'Remote Health Management System', 
      logo: 'RemoteHealth',
      color: 'bg-purple-600'
    },
    { 
      name: 'PracticeMed', 
      logo: 'PracticeMed',
      color: 'bg-indigo-600'
    },
    { 
      name: 'Patient Referral Platform', 
      logo: 'PatientReferral',
      color: 'bg-teal-600'
    },
    { 
      name: 'Data Registries', 
      logo: 'DataRegistries',
      color: 'bg-orange-600'
    },
    { 
      name: 'RotaMed', 
      logo: 'RotaMed',
      color: 'bg-pink-600'
    }
  ];

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-2 font-sans bg-white" data-scroll-section>
      {/* Header Section */}
      <div className="w-full flex items-center justify-center pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8 md:pb-12">
        <div className="text-center max-w-4xl">
          {/* Red pill tag */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block bg-[#FF0000] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4"
          >
            #Our Products
          </motion.div>
          
          {/* Main title */}
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[3rem] font-medium text-gray-800 leading-tight"
            data-scroll
            data-scroll-speed="0.5"
          >
            Our Healthcare Technology<br/>Solutions
          </motion.h2>
        </div>
      </div>

      {/* Products List */}
      <div className="relative mx-auto w-full" data-scroll data-scroll-speed="0.3">
        {products.map((product, index) => (
          <motion.div
            key={index}
            ref={el => productRefs.current[index] = el}
            className="relative"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => {
              setHoveredIndex(null);
              setMousePosition({ x: 0, y: 0 });
            }}
            onMouseMove={(e) => handleMouseMove(e, index)}
          >
            <motion.div
              animate={{ 
                backgroundColor: hoveredIndex === index ? '#FF0000' : '#FFFFFF',
                color: hoveredIndex === index ? '#FFFFFF' : '#1F2937'
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`
                flex items-center justify-between 
                border-t border-gray-200 
                cursor-pointer 
                h-16 sm:h-20 lg:h-24
                px-4 sm:px-6 lg:px-8
                transition-all duration-300
                bg-white text-gray-800
                ${index === products.length - 1 ? 'border-b' : ''}
              `}
              onClick={() => {
                if (product.name === 'DictateMed') {
                  window.open('https://dictatemed.com/', '_blank');
                }
              }}
            >
              {/* Product Name */}
              <span className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-[1.5rem] font-medium leading-tight">
                {product.name}
              </span>

              {/* Arrow */}
              <motion.span
                whileHover={{ 
                  scale: 1.2,
                  x: 5,
                  transition: { duration: 0.2 }
                }}
                animate={{
                  color: hoveredIndex === index ? '#FFFFFF' : '#6B7280'
                }}
                transition={{ 
                  duration: 0.3, 
                  delay: 0.1,
                  ease: "easeInOut"
                }}
                className="text-xl sm:text-2xl lg:text-3xl"
              >
                {hoveredIndex === index ? (
                  <BsArrowUpRightCircle />
                ) : (
                  <GoArrowUpRight />
                )}
              </motion.span>

              {/* Hover Card Animation for all products */}
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    initial={{ 
                      opacity: 0, 
                      scale: 0.7, 
                      rotate: -8
                    }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1, 
                      rotate: -3,
                      x: Math.min(Math.max(mousePosition.x - 80, -120), 120),
                      y: Math.min(Math.max(mousePosition.y - 40, -30), 30)
                    }}
                    exit={{ 
                      opacity: 0, 
                      scale: 0.7, 
                      rotate: -8
                    }}
                    transition={{ 
                      type: 'spring', 
                      stiffness: 300, 
                      damping: 30,
                      duration: 0.4
                    }}
                    className="absolute z-30 pointer-events-none hidden sm:block"
                    style={{
                      left: `${Math.min(Math.max(mousePosition.x - 80, 20), typeof window !== 'undefined' ? window.innerWidth - 180 : 800)}px`,
                      top: `${Math.min(Math.max(mousePosition.y - 40, 10), 50)}px`
                    }}
                  >
                    <div className="bg-gray-300 shadow-2xl rounded-xl p-3 sm:p-5 w-[180px] sm:w-[200px] h-[200px] sm:h-[220px] border border-gray-200 backdrop-blur-sm flex items-center justify-center">
                      {product.name === 'DictateMed' && (
                        <img 
                          src="/DictateMed.png" 
                          alt="DictateMed Logo" 
                          className="max-w-full max-h-full object-contain"
                        />
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Products;
