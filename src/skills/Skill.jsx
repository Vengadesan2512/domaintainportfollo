import React from 'react'
import '../skills/skill.css'
import { skills } from '../assets/assest';
import { useScrollAnimate } from '../ScrollAnimation';



const Skill = () => {
  const [aboutRef, animate] = useScrollAnimate();
  return (
    <div ref={aboutRef} className={`skill-maincontainer ${animate ? "animate" : ""}`}>
      <div className='skill-subcontainer'>
        <div className='skill-heading'>
          <h1>TECH SKILLS</h1>
          </div>
          <div className='skill-cards'>
            {
              skills.map((item,index)=>(
   <div className='card card-animate' key={index}  style={{ animationDelay: `${index * 0.2}s` }}>
<img src={item.icon} width={100} alt="" />
<p>{item.name}</p>
            </div>
              ))
            }
         
          </div>
        
      </div>
    </div>
  )
}

export default Skill;