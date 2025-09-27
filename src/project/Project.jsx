import React from 'react'
import '../project/project.css'
import assetImg from '../assets/assest';
import projects from '../assets/project';

const Project = () => {
 
  return (
    <div className="project-maincontainer">
      <div className='project-subcontainer'>
        <div className='project-title'><h1>Projects</h1></div>
        <div className='project-list'>
          {
            projects.map((item,index)=>(
 <div  className= "project-cards" key={index}>
        <div className='project-photos'><img src={item.image} width={650} alt="" /></div>
            <div className='project-description'>{item.description}
               <div className='project-btns'>
<a target='_blank' href={item.front} >Client Side</a>
<a target='_blank' href={item.back}>Server Side</a>
<a target='_blank' href={item.live}>Live Link</a>
            </div>
            </div>
           
          </div>
          
            ))
          }
         
        </div>
      </div>
    </div>
  )
}

export default Project;