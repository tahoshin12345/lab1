import { Route, Routes } from 'react-router-dom'
import Home from './home'
import Products from './products'
import About from './about'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/about" element={<About />} />
    </Routes>
  )
}

export default App
