import React from 'react'
import { useParams } from 'react-router-dom'
import family from '../data/family'

const Family = () => {
    const { id } = useParams();
    const member = family.find((item) => item.id === parseInt(id));
  if (!member) {
    return <div>Member not found</div>;
  }

  return (
    <div>
      <h1>{member?.name}</h1>
      <p>{member?.job}</p>
    </div>
  )
}

export default Family