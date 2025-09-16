import React from 'react'

const skills = [
  "JavaScript (ES6+)",
  "Python",
  "C++",
  "HTML5",
  "CSS3",
  "React.js",
  "Tailwind CSS",
  "GSAP (animations)",
  "Three.js (basic 3D integration)",
  "Node.js",
  "Express.js (RESTful APIs)",
  "Firebase",
  "Git & GitHub",
  "Vercel (deployment)"
];


const Skills = () => {
  return (
    <section id='skills' className='py-24 px-4 relative bg-secondary/30'>

      <div className='container mx-auto max-w-5xl'>
        <h2 className='text-3xl md:text-4xl font-bold text-center mb-12'>
          My <span className='text-primary'>Skills</span>
        </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {skills.map((skill,key)=>(
            <div key={key} className='bg-card p-6 rounded-lg shadow-xs card-hover'>
              <div className='text-center mb-4'>
                <h3 className='font-semibold'>{skill}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills