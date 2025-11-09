import React, { useState } from 'react'


const Home = () => {
    const [Counter, setCounter] = useState(0)
    const healding = () =>{
        setCounter(Counter + 1)
    }
  return (
    <div>
        <h1>Count: {Counter}</h1>
<button onClick={healding}>click me</button>
    </div>
  )
}

export default Home