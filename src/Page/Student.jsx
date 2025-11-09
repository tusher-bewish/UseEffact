import React, { useState } from 'react'


const Student = () => {
  const [counter, setcounter] = useState({
    name:"Student Name",
    age: null,
    subject: "Unknow"
  })
  const handeling= () =>{
    setcounter({
      name: "Tusher",
      age: 20,
      subject: "CST"
    })
  }
  return (
    <div>
      <h2>Name: {counter.name}</h2>
      <h2>Age:{counter.age}</h2>
      <h2>Subject: {counter.subject}</h2>
      <button onClick={handeling}>click me</button>
    </div>
  )
}

export default Student