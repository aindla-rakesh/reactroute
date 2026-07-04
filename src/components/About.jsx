import React from 'react'
import about from '../data/about'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div>
<h1>About My Seif</h1>

<div>

   {about.map((item) => (
      <div key={item.id}>
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <Link to={`/about/${item.id}`}>Family Details</Link>
      </div>
    ))

   }     
    
</div>
    </div>
  )
}

export default About