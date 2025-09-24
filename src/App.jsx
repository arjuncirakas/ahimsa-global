import React from 'react'
import HeroSection from './components/HeroSection'
import About from './components/About'
import Weoffer from './components/Weoffer'
import ImageComponent from './components/ImageComponent'
import Differece from './components/Differece'
import OurProcess from './components/OurProcess'
import Partner from './components/Partner'
import Products from './components/Products'
import ConnectSection from './components/ConnectSection'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <HeroSection/>
      <About/>
      <ImageComponent/>
      <Weoffer/>
      <Differece/>
      <OurProcess/>
      <Partner/>
      <Products/>
      <ConnectSection/>
      <Footer/>
    </div>
  )
}

export default App