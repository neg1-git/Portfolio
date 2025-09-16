import React from 'react'
import ThemeToggle from '../components/ThemeToggle'
import StarBackground from '../components/StarBackground'
import Navbar from '../components/Navbar'
import { Hero } from '../components/Hero'
import AboutMe from '../components/AboutMe'
import Skills from '../components/Skills'
import { Contact, Projector } from 'lucide-react'
import Projects from '../components/Projects'
import Footer from '../components/Footer'


const Home = () => {
  return (
    <div className='min-h-screen'>
      <ThemeToggle/>
      <StarBackground/>
      <Navbar/>
      <main>
          <Hero/>
          <AboutMe/>
          <Skills/>
          <Projects/>
          <Footer/>
      </main>
    </div>
  )
}

export default Home