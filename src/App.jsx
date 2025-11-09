import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./Page/Home"
import Mainas from "./Page/Mainas"
import Student from "./Page/Student"
import Useeffact from "./Page/Useeffact"

const App = () => {
  return (
      <BrowserRouter>
    <Routes>
      <Route path="/ome" element={<Home />}/>
      <Route path='/Mainas' element={<Mainas/>} />
      <Route path='/Student' element={<Student />} />
      <Route path='/Useeffact' element = {<Useeffact/>} />
    </Routes>
  </BrowserRouter>
  )
}

export default App
