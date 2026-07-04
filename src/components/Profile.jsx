import React from 'react'
import profile from '../data/data'

const Profile = () => {

  return (
    <div><h1>Profiles</h1>
    <div>
       {profile.map((item) => (
          <div key={item.id}>
            <h2>{item.name}</h2>
            <p>{item.address}</p>
          </div>
        ))}
      </div>
    </div>
  )

}

export default Profile