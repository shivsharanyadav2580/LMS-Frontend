import { useState } from 'react'
import Home from './Screen/Home'
import Course from './Screen/Course'
import Cart from './Screen/Cart'
import { Route , Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  )
}

export default App
