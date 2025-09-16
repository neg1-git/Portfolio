import { ArrowDown } from 'lucide-react'
import React from 'react'

export const Hero = () => {
  return (
    <div id='hero' className='relative min-h-screen flex flex-col items-center justify-center'>
      <div className='container max-w-4xl mx-auto text-center z-10'>
        <div className='space-y-6'>
          <h1 className='text-4xl md:text-6xl font-bold tracking-tight'>
            <span className='opacity-0 animate-fade-in'>Hi, I am</span>
            <span className='text-primary opacity-0 animate-fade-in-delay-1'> Sahil</span>
            <span className='opacity-0 text-gradient animate-fade-in-delay-2'> Negi</span>
          </h1>
          <p className='text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3'>
            a React-focused developer who crafts sleek, modern, and responsive web apps that are as clean and smooth as it is fun to use.
          </p>
          <div className='opacity-0 animate-fade-in-delay-4 pt-4'>
            <a href="#projects" className='cosmic-button'>
              My Work
            </a>
          </div>
        </div>
      </div>
      <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce'>
      <span className='text-sm text-muted-foreground mb-2'>Scroll</span>
      <ArrowDown/>
      </div>
    </div>
  )
}
