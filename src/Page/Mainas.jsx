import React, { useState } from 'react'


const Mainas = () => {
    const [Counter, setCounter] = useState(0)
    const healding = () =>{
        setCounter(Counter - 1)
    }
  return (
    <div>
        <h1>Count: {Counter}</h1>
        <button onClick={healding}>Click me </button>
    </div>
  )
}

export default Mainas