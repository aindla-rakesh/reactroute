import React from 'react'
import home from '../data/home'

const Home = () => {
  return (
    <div>
      <h1>Welcome to Our Website</h1>
      {home.map((item) => (
        <div key={item.id}>
          <h2>{item.location}</h2>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  )
}

export default Home